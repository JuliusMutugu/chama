import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import Web3 from 'web3';
import { toast } from 'react-hot-toast';

// Contract ABIs and addresses
const CHAMA_FACTORY_ABI = [
  {
    "inputs": [
      {"internalType": "string", "name": "_name", "type": "string"},
      {"internalType": "uint256", "name": "_contributionAmount", "type": "uint256"},
      {"internalType": "uint256", "name": "_cycleDuration", "type": "uint256"},
      {"internalType": "uint256", "name": "_maxMembers", "type": "uint256"}
    ],
    "name": "createGroup",
    "outputs": [{"internalType": "address", "name": "", "type": "address"}],
    "stateMutability": "payable",
    "type": "function"
  },
  {
    "inputs": [],
    "name": "getAllGroups",
    "outputs": [{"internalType": "address[]", "name": "", "type": "address[]"}],
    "stateMutability": "view",
    "type": "function"
  }
];

const ENHANCED_CHAMA_ABI = [
  {
    "inputs": [],
    "name": "contribute",
    "outputs": [],
    "stateMutability": "payable",
    "type": "function"
  },
  {
    "inputs": [],
    "name": "getGroupInfo",
    "outputs": [
      {"internalType": "string", "name": "name", "type": "string"},
      {"internalType": "uint256", "name": "contributionAmount", "type": "uint256"},
      {"internalType": "uint256", "name": "totalMembers", "type": "uint256"},
      {"internalType": "uint256", "name": "currentCycle", "type": "uint256"},
      {"internalType": "uint256", "name": "totalBalance", "type": "uint256"}
    ],
    "stateMutability": "view",
    "type": "function"
  },
  {
    "inputs": [{"internalType": "address", "name": "_member", "type": "address"}],
    "name": "getMemberInfo",
    "outputs": [
      {"internalType": "bool", "name": "isActive", "type": "bool"},
      {"internalType": "uint256", "name": "totalContributions", "type": "uint256"},
      {"internalType": "uint256", "name": "rotationOrder", "type": "uint256"},
      {"internalType": "bool", "name": "hasReceived", "type": "bool"}
    ],
    "stateMutability": "view",
    "type": "function"
  }
];

// Network configurations
const NETWORKS = {
  localhost: {
    chainId: '0x539', // 1337 in hex
    chainName: 'Localhost 8545',
    nativeCurrency: { name: 'ETH', symbol: 'ETH', decimals: 18 },
    rpcUrls: ['http://127.0.0.1:8545'],
    blockExplorerUrls: null,
  },
  polygon: {
    chainId: '0x89', // 137 in hex
    chainName: 'Polygon Mainnet',
    nativeCurrency: { name: 'MATIC', symbol: 'MATIC', decimals: 18 },
    rpcUrls: ['https://polygon-rpc.com/'],
    blockExplorerUrls: ['https://polygonscan.com/'],
  },
  mumbai: {
    chainId: '0x13881', // 80001 in hex
    chainName: 'Mumbai Testnet',
    nativeCurrency: { name: 'MATIC', symbol: 'MATIC', decimals: 18 },
    rpcUrls: ['https://rpc-mumbai.maticvigil.com/'],
    blockExplorerUrls: ['https://mumbai.polygonscan.com/'],
  }
};

const MetaMaskContext = createContext();

export const useMetaMask = () => {
  const context = useContext(MetaMaskContext);
  if (!context) {
    throw new Error('useMetaMask must be used within MetaMaskProvider');
  }
  return context;
};

export const MetaMaskProvider = ({ children }) => {
  const [account, setAccount] = useState(null);
  const [web3, setWeb3] = useState(null);
  const [isConnecting, setIsConnecting] = useState(false);
  const [chainId, setChainId] = useState(null);
  const [balance, setBalance] = useState('0');
  const [isMetaMaskInstalled, setIsMetaMaskInstalled] = useState(false);
  const [contracts, setContracts] = useState({
    factory: null,
    chamaGroups: new Map()
  });

  // Contract addresses (these would be loaded from environment or config)
  const FACTORY_ADDRESS = process.env.REACT_APP_FACTORY_ADDRESS || '0x5FbDB2315678afecb367f032d93F642f64180aa3';

  // Check if MetaMask is installed
  useEffect(() => {
    const checkMetaMask = () => {
      if (typeof window !== 'undefined' && typeof window.ethereum !== 'undefined') {
        setIsMetaMaskInstalled(true);
        initializeWeb3();
      } else {
        setIsMetaMaskInstalled(false);
        console.log('MetaMask is not installed');
      }
    };

    checkMetaMask();
  }, []);

  // Initialize Web3 instance
  const initializeWeb3 = useCallback(async () => {
    if (window.ethereum) {
      const web3Instance = new Web3(window.ethereum);
      setWeb3(web3Instance);

      // Get current account if already connected
      try {
        const accounts = await web3Instance.eth.getAccounts();
        if (accounts.length > 0) {
          setAccount(accounts[0]);
          updateBalance(accounts[0], web3Instance);
        }

        // Get current chain ID
        const currentChainId = await web3Instance.eth.getChainId();
        setChainId(currentChainId);

        // Initialize contracts
        initializeContracts(web3Instance);
      } catch (error) {
        console.error('Error initializing Web3:', error);
      }
    }
  }, []);

  // Initialize smart contracts
  const initializeContracts = useCallback((web3Instance) => {
    try {
      // Initialize factory contract
      const factoryContract = new web3Instance.eth.Contract(CHAMA_FACTORY_ABI, FACTORY_ADDRESS);
      
      setContracts(prev => ({
        ...prev,
        factory: factoryContract
      }));
    } catch (error) {
      console.error('Error initializing contracts:', error);
    }
  }, [FACTORY_ADDRESS]);

  // Update balance
  const updateBalance = useCallback(async (address, web3Instance = web3) => {
    if (address && web3Instance) {
      try {
        const balanceWei = await web3Instance.eth.getBalance(address);
        const balanceEth = web3Instance.utils.fromWei(balanceWei, 'ether');
        setBalance(balanceEth);
      } catch (error) {
        console.error('Error updating balance:', error);
      }
    }
  }, [web3]);

  // Connect to MetaMask
  const connectWallet = useCallback(async () => {
    if (!isMetaMaskInstalled) {
      toast.error('Please install MetaMask to continue');
      window.open('https://metamask.io/download/', '_blank');
      return;
    }

    setIsConnecting(true);
    try {
      // Request account access
      const accounts = await window.ethereum.request({
        method: 'eth_requestAccounts',
      });

      if (accounts.length > 0) {
        setAccount(accounts[0]);
        updateBalance(accounts[0]);
        toast.success('Wallet connected successfully!');

        // Switch to correct network for demo
        await switchToNetwork('localhost');
      }
    } catch (error) {
      console.error('Error connecting to MetaMask:', error);
      if (error.code === 4001) {
        toast.error('Please connect to MetaMask to continue');
      } else {
        toast.error('Failed to connect wallet');
      }
    } finally {
      setIsConnecting(false);
    }
  }, [isMetaMaskInstalled, updateBalance]);

  // Disconnect wallet
  const disconnectWallet = useCallback(() => {
    setAccount(null);
    setBalance('0');
    toast.success('Wallet disconnected');
  }, []);

  // Switch network
  const switchToNetwork = useCallback(async (networkKey) => {
    if (!window.ethereum) return;

    const network = NETWORKS[networkKey];
    if (!network) {
      toast.error('Network not supported');
      return;
    }

    try {
      await window.ethereum.request({
        method: 'wallet_switchEthereumChain',
        params: [{ chainId: network.chainId }],
      });
      
      setChainId(parseInt(network.chainId, 16));
      toast.success(`Switched to ${network.chainName}`);
    } catch (switchError) {
      // This error code indicates that the chain has not been added to MetaMask
      if (switchError.code === 4902) {
        try {
          await window.ethereum.request({
            method: 'wallet_addEthereumChain',
            params: [network],
          });
          toast.success(`Added and switched to ${network.chainName}`);
        } catch (addError) {
          console.error('Error adding network:', addError);
          toast.error('Failed to add network');
        }
      } else {
        console.error('Error switching network:', switchError);
        toast.error('Failed to switch network');
      }
    }
  }, []);

  // Create a new Chama group
  const createChamaGroup = useCallback(async (groupData) => {
    if (!contracts.factory || !account || !web3) {
      toast.error('Please connect your wallet first');
      return null;
    }

    try {
      const { name, contributionAmount, cycleDuration, maxMembers } = groupData;
      
      // Convert contribution amount to Wei
      const contributionWei = web3.utils.toWei(contributionAmount.toString(), 'ether');
      
      // Group creation fee (0.01 ETH)
      const creationFee = web3.utils.toWei('0.01', 'ether');

      toast.loading('Creating new Chama group...');

      const tx = await contracts.factory.methods
        .createGroup(name, contributionWei, cycleDuration, maxMembers)
        .send({
          from: account,
          value: creationFee,
          gas: 500000
        });

      toast.dismiss();
      toast.success('Chama group created successfully!');
      
      return tx;
    } catch (error) {
      toast.dismiss();
      console.error('Error creating Chama group:', error);
      toast.error('Failed to create group');
      return null;
    }
  }, [contracts.factory, account, web3]);

  // Join a Chama group
  const joinChamaGroup = useCallback(async (groupAddress) => {
    if (!account || !web3) {
      toast.error('Please connect your wallet first');
      return null;
    }

    try {
      // Create contract instance for the specific group
      const groupContract = new web3.eth.Contract(ENHANCED_CHAMA_ABI, groupAddress);
      
      toast.loading('Joining Chama group...');

      const tx = await groupContract.methods
        .joinGroup()
        .send({
          from: account,
          gas: 300000
        });

      toast.dismiss();
      toast.success('Successfully joined the group!');
      
      return tx;
    } catch (error) {
      toast.dismiss();
      console.error('Error joining group:', error);
      toast.error('Failed to join group');
      return null;
    }
  }, [account, web3]);

  // Make contribution to group
  const makeContribution = useCallback(async (groupAddress, amount) => {
    if (!account || !web3) {
      toast.error('Please connect your wallet first');
      return null;
    }

    try {
      const groupContract = new web3.eth.Contract(ENHANCED_CHAMA_ABI, groupAddress);
      const amountWei = web3.utils.toWei(amount.toString(), 'ether');

      toast.loading('Processing contribution...');

      const tx = await groupContract.methods
        .contribute()
        .send({
          from: account,
          value: amountWei,
          gas: 300000
        });

      toast.dismiss();
      toast.success('Contribution successful!');
      
      // Update balance after transaction
      updateBalance(account);
      
      return tx;
    } catch (error) {
      toast.dismiss();
      console.error('Error making contribution:', error);
      toast.error('Failed to make contribution');
      return null;
    }
  }, [account, web3, updateBalance]);

  // Get group information
  const getGroupInfo = useCallback(async (groupAddress) => {
    if (!web3) return null;

    try {
      const groupContract = new web3.eth.Contract(ENHANCED_CHAMA_ABI, groupAddress);
      const groupInfo = await groupContract.methods.getGroupInfo().call();
      
      return {
        name: groupInfo.name,
        contributionAmount: web3.utils.fromWei(groupInfo.contributionAmount, 'ether'),
        totalMembers: parseInt(groupInfo.totalMembers),
        currentCycle: parseInt(groupInfo.currentCycle),
        totalBalance: web3.utils.fromWei(groupInfo.totalBalance, 'ether')
      };
    } catch (error) {
      console.error('Error getting group info:', error);
      return null;
    }
  }, [web3]);

  // Get member information
  const getMemberInfo = useCallback(async (groupAddress, memberAddress = account) => {
    if (!web3 || !memberAddress) return null;

    try {
      const groupContract = new web3.eth.Contract(ENHANCED_CHAMA_ABI, groupAddress);
      const memberInfo = await groupContract.methods.getMemberInfo(memberAddress).call();
      
      return {
        isActive: memberInfo.isActive,
        totalContributions: web3.utils.fromWei(memberInfo.totalContributions, 'ether'),
        rotationOrder: parseInt(memberInfo.rotationOrder),
        hasReceived: memberInfo.hasReceived
      };
    } catch (error) {
      console.error('Error getting member info:', error);
      return null;
    }
  }, [web3, account]);

  // Listen to account changes
  useEffect(() => {
    if (window.ethereum) {
      const handleAccountsChanged = (accounts) => {
        if (accounts.length === 0) {
          disconnectWallet();
        } else if (accounts[0] !== account) {
          setAccount(accounts[0]);
          updateBalance(accounts[0]);
        }
      };

      const handleChainChanged = (chainId) => {
        setChainId(parseInt(chainId, 16));
        window.location.reload(); // Reload page to reset app state
      };

      window.ethereum.on('accountsChanged', handleAccountsChanged);
      window.ethereum.on('chainChanged', handleChainChanged);

      return () => {
        window.ethereum.removeListener('accountsChanged', handleAccountsChanged);
        window.ethereum.removeListener('chainChanged', handleChainChanged);
      };
    }
  }, [account, disconnectWallet, updateBalance]);

  const value = {
    // State
    account,
    web3,
    isConnecting,
    chainId,
    balance,
    isMetaMaskInstalled,
    contracts,
    
    // Actions
    connectWallet,
    disconnectWallet,
    switchToNetwork,
    createChamaGroup,
    joinChamaGroup,
    makeContribution,
    getGroupInfo,
    getMemberInfo,
    
    // Utilities
    formatAddress: (address) => address ? `${address.slice(0, 6)}...${address.slice(-4)}` : '',
    formatBalance: (balance) => parseFloat(balance).toFixed(4),
    isCorrectNetwork: chainId === 1337 || chainId === 137 || chainId === 80001, // localhost, polygon, or mumbai
  };

  return (
    <MetaMaskContext.Provider value={value}>
      {children}
    </MetaMaskContext.Provider>
  );
};
