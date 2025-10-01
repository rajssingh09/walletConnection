import React, { useEffect, useState } from 'react';
import { ethers } from 'ethers';

const ConnectWallet = () => {
  const [walletAccount, setWalletAccount] = useState('');
  const [provider, setProvider] = useState(null);

  // Function to connect to the wallet
  const connectToWallet = async () => {
    // Check if MetaMask is installed
    if (!window.ethereum) {
      alert("Please install MetaMask to use this feature.");
      console.log("Connect To MetaMask Wallet");
      return; // Stop execution if MetaMask isn't available
    }

    try {
      // 1. Request account access
      const accounts = await window.ethereum.request({
        method: 'eth_requestAccounts',
      });
      const account = accounts[0];
      setWalletAccount(account);

      // 2. Create an ethers provider
      const web3Provider = new ethers.providers.Web3Provider(window.ethereum);
      setProvider(web3Provider);

    } catch (error) {
      alert("Error connecting to wallet.");
      console.error("Error In Wallet Connection", error);
    }
  };

  // Handler for when the account changes in MetaMask
  const handleAccountChange = (accounts) => {
    if (accounts.length === 0) {
      // MetaMask is locked or the user has disconnected all accounts
      console.log('Please connect to MetaMask.');
      setWalletAccount('');
    } else if (accounts[0] !== walletAccount) {
      setWalletAccount(accounts[0]);
    }
  };

  // Handler for when the network (chain) changes
  const handleChainChange = () => {
    // A page reload is the recommended way to handle chain changes
    window.location.reload();
  };

  // Set up event listeners on component mount
  useEffect(() => {
    if (window.ethereum) {
      window.ethereum.on("accountsChanged", handleAccountChange);
      window.ethereum.on("chainChanged", handleChainChange);

      // Clean up listeners on component unmount
      return () => {
        window.ethereum.removeListener("accountsChanged", handleAccountChange);
        window.ethereum.removeListener("chainChanged", handleChainChange);
      };
    }
  }, [walletAccount]); // Re-run effect if walletAccount changes

  return (
    <div className='flex bg-zinc-900 h-screen w-screen items-center justify-center text-white'>
      <div className='text-center'>
        {walletAccount ? (
          <div>
            <p>Connected Account:</p>
            <p className="font-mono bg-zinc-700 p-2 rounded mt-2">{walletAccount}</p>
          </div>
        ) : (
          <button
            onClick={connectToWallet}
            className='p-3 bg-blue-600 hover:bg-blue-700 rounded-lg font-bold'
          >
            Connect Wallet
          </button>
        )}
      </div>
    </div>
  );
};

export default ConnectWallet;