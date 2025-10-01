import React, { useState, useEffect } from 'react';
import { ethers } from 'ethers';

const WalletConnect = () => {
  const [walletAddress, setWalletAddress] = useState('');
  const [error, setError] = useState('');

  // Function to check if MetaMask is installed
  const checkMetaMaskInstalled = () => {
    if (!window.ethereum) {
      setError('MetaMask is not installed. Please install it to continue.');
      return false;
    }
    return true;
  };

  // Connect Wallet
  const connectWallet = async () => {
    if (!checkMetaMaskInstalled()) return;

    try {
      const [account] = await window.ethereum.request({ method: 'eth_requestAccounts' });
      setWalletAddress(account);
      setError('');
    } catch (err) {
      setError('Connection to MetaMask failed.');
      console.error(err);
    }
  };

  // Handle account change
  const handleAccountsChanged = (accounts) => {
    if (accounts.length === 0) {
      setWalletAddress('');
      setError('Please connect to MetaMask.');
    } else {
      setWalletAddress(accounts[0]);
    }
  };

  // Handle network change
  const handleChainChanged = (_chainId) => {
    window.location.reload();
  };

  useEffect(() => {
    if (window.ethereum) {
      window.ethereum.on('accountsChanged', handleAccountsChanged);
      window.ethereum.on('chainChanged', handleChainChanged);

      return () => {
        window.ethereum.removeListener('accountsChanged', handleAccountsChanged);
        window.ethereum.removeListener('chainChanged', handleChainChanged);
      };
    }
  }, []);

  return (
    <div
      className={`${darkMode ? "dark" : ""} bg-white dark:bg-zinc-800 grid place-items-center h-screen w-full`}
    >
      <div className="bg-zinc-100 dark:bg-zinc-700 p-2 rounded-xl">
        <button
          onClick={() => setDarkMode(false)}
          className="bg-transparent p-3 hover:bg-zinc-200 dark:hover:bg-zinc-100/10 rounded-lg text-black dark:text-white"
        >
          <LuSun />
        </button>
        <button
          onClick={() => setDarkMode(true)}
          className="bg-transparent p-3 hover:bg-zinc-200 dark:hover:bg-zinc-100/10 rounded-lg text-black dark:text-white"
        >
          <LuMoon />
        </button>
      </div>
    </div>
    </div>
    
       
  );
};

export default WalletConnect;
