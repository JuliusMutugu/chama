// Enhanced Curve Finance Integration Contract
// SPDX-License-Identifier: MIT
pragma solidity ^0.8.19;

import "@openzeppelin/contracts/security/ReentrancyGuard.sol";
import "@openzeppelin/contracts/access/AccessControl.sol";
import "@openzeppelin/contracts/security/Pausable.sol";
import "./interfaces/ICurvePool.sol";

/**
 * @title CurveYieldManager
 * @dev Manages yield generation through Curve Finance pools for Chama groups
 * @notice This contract integrates with Curve stablecoin pools to generate yield on idle funds
 */
contract CurveYieldManager is ReentrancyGuard, AccessControl, Pausable {
    bytes32 public constant YIELD_MANAGER_ROLE = keccak256("YIELD_MANAGER_ROLE");
    
    struct YieldStrategy {
        address curvePool;
        address lpToken;
        uint256 targetAllocation; // Percentage in basis points (10000 = 100%)
        uint256 minLiquidity;     // Minimum liquidity threshold
        bool isActive;
    }
    
    struct GroupYieldInfo {
        uint256 principalAmount;
        uint256 yieldEarned;
        uint256 lastUpdateTime;
        uint256 strategyId;
    }
    
    // Curve pool interfaces
    mapping(uint256 => YieldStrategy) public yieldStrategies;
    mapping(address => GroupYieldInfo) public groupYieldInfo;
    
    // Events
    event YieldStrategyAdded(uint256 indexed strategyId, address indexed curvePool);
    event FundsStaked(address indexed group, uint256 amount, uint256 strategyId);
    event YieldHarvested(address indexed group, uint256 yieldAmount);
    event FundsWithdrawn(address indexed group, uint256 principal, uint256 yield);
    
    // Popular Curve pools for stablecoin strategies
    address public constant CURVE_3POOL = 0xbEbc44782C7dB0a1A60Cb6fe97d0b483032FF1C7; // 3Pool: DAI/USDC/USDT
    address public constant CURVE_FRAX = 0xd632f22692FaC7611d2AA1C0D552930D43CAEd3B; // FRAX/USDC
    
    constructor() {
        _grantRole(DEFAULT_ADMIN_ROLE, msg.sender);
        _grantRole(YIELD_MANAGER_ROLE, msg.sender);
        
        // Initialize default strategies
        _addYieldStrategy(0, CURVE_3POOL, 0x6c3F90f043a72FA612cbac8115EE7e52BDe6E490, 7000, 1000 ether);
        _addYieldStrategy(1, CURVE_FRAX, 0x3175Df0976dFA876431C2E9eE6Bc45b65d3473CC, 3000, 500 ether);
    }
    
    /**
     * @dev Add a new yield strategy
     */
    function _addYieldStrategy(
        uint256 strategyId,
        address curvePool,
        address lpToken,
        uint256 targetAllocation,
        uint256 minLiquidity
    ) internal {
        yieldStrategies[strategyId] = YieldStrategy({
            curvePool: curvePool,
            lpToken: lpToken,
            targetAllocation: targetAllocation,
            minLiquidity: minLiquidity,
            isActive: true
        });
        
        emit YieldStrategyAdded(strategyId, curvePool);
    }
    
    /**
     * @dev Stake group funds in optimal Curve pool
     * @param groupAddress The address of the Chama group contract
     * @param amount Amount to stake in stablecoin
     * @param tokenIndex Token index in the Curve pool (0=DAI, 1=USDC, 2=USDT)
     */
    function stakeGroupFunds(
        address groupAddress,
        uint256 amount,
        uint256 tokenIndex
    ) external onlyRole(YIELD_MANAGER_ROLE) nonReentrant whenNotPaused {
        require(amount > 0, "Amount must be greater than 0");
        
        // Select optimal strategy based on current market conditions
        uint256 optimalStrategy = _selectOptimalStrategy(amount);
        YieldStrategy memory strategy = yieldStrategies[optimalStrategy];
        require(strategy.isActive, "Strategy is not active");
        
        // Prepare liquidity array for Curve pool
        uint256[3] memory amounts;
        amounts[tokenIndex] = amount;
        
        // Add liquidity to Curve pool
        ICurvePool(strategy.curvePool).add_liquidity(amounts, 0);
        
        // Update group yield info
        GroupYieldInfo storage groupInfo = groupYieldInfo[groupAddress];
        groupInfo.principalAmount += amount;
        groupInfo.lastUpdateTime = block.timestamp;
        groupInfo.strategyId = optimalStrategy;
        
        emit FundsStaked(groupAddress, amount, optimalStrategy);
    }
    
    /**
     * @dev Harvest accumulated yield for a group
     * @param groupAddress The address of the Chama group contract
     */
    function harvestYield(address groupAddress) 
        external 
        onlyRole(YIELD_MANAGER_ROLE) 
        nonReentrant 
        returns (uint256 yieldAmount) 
    {
        GroupYieldInfo storage groupInfo = groupYieldInfo[groupAddress];
        require(groupInfo.principalAmount > 0, "No staked funds");
        
        // Calculate current LP token value
        YieldStrategy memory strategy = yieldStrategies[groupInfo.strategyId];
        uint256 currentValue = _calculateLPTokenValue(strategy.lpToken, groupInfo.principalAmount);
        
        if (currentValue > groupInfo.principalAmount) {
            yieldAmount = currentValue - groupInfo.principalAmount;
            groupInfo.yieldEarned += yieldAmount;
            groupInfo.lastUpdateTime = block.timestamp;
            
            emit YieldHarvested(groupAddress, yieldAmount);
        }
        
        return yieldAmount;
    }
    
    /**
     * @dev Withdraw funds and yield for group payout
     * @param groupAddress The address of the Chama group contract
     * @param recipient Address to receive the funds
     */
    function withdrawGroupFunds(
        address groupAddress,
        address recipient,
        uint256 withdrawAmount
    ) external onlyRole(YIELD_MANAGER_ROLE) nonReentrant returns (uint256 totalAmount) {
        GroupYieldInfo storage groupInfo = groupYieldInfo[groupAddress];
        require(groupInfo.principalAmount >= withdrawAmount, "Insufficient staked funds");
        
        // Harvest any pending yield first
        uint256 pendingYield = harvestYield(groupAddress);
        
        // Calculate withdrawal from Curve pool
        YieldStrategy memory strategy = yieldStrategies[groupInfo.strategyId];
        
        // Remove liquidity from Curve pool
        uint256 lpTokenAmount = _calculateLPTokensToWithdraw(strategy.lpToken, withdrawAmount);
        ICurvePool(strategy.curvePool).remove_liquidity_one_coin(lpTokenAmount, 1, 0); // Withdraw as USDC
        
        // Update group info
        groupInfo.principalAmount -= withdrawAmount;
        totalAmount = withdrawAmount + (groupInfo.yieldEarned * withdrawAmount / groupInfo.principalAmount);
        groupInfo.yieldEarned -= (groupInfo.yieldEarned * withdrawAmount / groupInfo.principalAmount);
        
        // Transfer funds to recipient
        // Note: In production, this would interact with the actual stablecoin contracts
        
        emit FundsWithdrawn(groupAddress, withdrawAmount, totalAmount - withdrawAmount);
        
        return totalAmount;
    }
    
    /**
     * @dev Get current yield information for a group
     */
    function getGroupYieldInfo(address groupAddress) 
        external 
        view 
        returns (
            uint256 principalAmount,
            uint256 currentYield,
            uint256 totalValue,
            uint256 apy
        ) 
    {
        GroupYieldInfo memory groupInfo = groupYieldInfo[groupAddress];
        principalAmount = groupInfo.principalAmount;
        
        if (principalAmount > 0) {
            YieldStrategy memory strategy = yieldStrategies[groupInfo.strategyId];
            uint256 currentValue = _calculateLPTokenValue(strategy.lpToken, principalAmount);
            currentYield = currentValue > principalAmount ? currentValue - principalAmount : 0;
            totalValue = currentValue;
            
            // Calculate APY based on time elapsed
            uint256 timeElapsed = block.timestamp - groupInfo.lastUpdateTime;
            if (timeElapsed > 0 && currentYield > 0) {
                apy = (currentYield * 365 days * 10000) / (principalAmount * timeElapsed);
            }
        }
    }
    
    /**
     * @dev Select optimal yield strategy based on current conditions
     */
    function _selectOptimalStrategy(uint256 amount) internal view returns (uint256) {
        // For demo: Simple strategy selection based on amount
        // In production: Would analyze current pool APYs, TVL, etc.
        
        if (amount >= 10000 ether) {
            return 0; // 3Pool for large amounts
        } else {
            return 1; // FRAX pool for smaller amounts
        }
    }
    
    /**
     * @dev Calculate current LP token value
     */
    function _calculateLPTokenValue(address lpToken, uint256 principalAmount) 
        internal 
        view 
        returns (uint256) 
    {
        // Simplified calculation for demo
        // In production: Would use Curve pool's get_virtual_price() and actual LP balance
        return principalAmount + (principalAmount * 8 / 100); // Simulate 8% yield
    }
    
    /**
     * @dev Calculate LP tokens needed for withdrawal
     */
    function _calculateLPTokensToWithdraw(address lpToken, uint256 amount) 
        internal 
        view 
        returns (uint256) 
    {
        // Simplified calculation for demo
        return amount; // 1:1 ratio for demo purposes
    }
    
    /**
     * @dev Get available yield strategies
     */
    function getAvailableStrategies() external view returns (YieldStrategy[] memory) {
        YieldStrategy[] memory strategies = new YieldStrategy[](2);
        strategies[0] = yieldStrategies[0];
        strategies[1] = yieldStrategies[1];
        return strategies;
    }
    
    /**
     * @dev Emergency pause function
     */
    function pause() external onlyRole(DEFAULT_ADMIN_ROLE) {
        _pause();
    }
    
    /**
     * @dev Unpause function
     */
    function unpause() external onlyRole(DEFAULT_ADMIN_ROLE) {
        _unpause();
    }
}

/**
 * @dev Interface for Curve pools
 */
interface ICurvePool {
    function add_liquidity(uint256[3] memory amounts, uint256 min_mint_amount) external;
    function remove_liquidity_one_coin(uint256 _token_amount, int128 i, uint256 min_amount) external;
    function get_virtual_price() external view returns (uint256);
    function balances(uint256 i) external view returns (uint256);
}
