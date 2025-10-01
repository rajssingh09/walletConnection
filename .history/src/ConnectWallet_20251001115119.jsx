import React, { useState, useEffect } from 'react';
import { ethers } from 'ethers';

const ConnectWallet = () => {
  const [walletAddress, setWalletAddress] = useState('');

  // Request account
  async function requestAccount() {
    if (window.ethereum) {
      try {
        const accounts = await window.ethereum.request({
          method: "eth_requestAccounts",
        });
        setWalletAddress(accounts[0]);
      } catch (error) {
        console.error("Error connecting:", error);
      }
    } else {
      alert('MetaMask not detected');
    }
  }

  // Connect wallet + setup provider
  async function connectWallet() {
    if (typeof window.ethereum !== 'undefined') {
      await requestAccount();
      const provider = new ethers.BrowserProvider(window.ethereum); // ethers v6
      const signer = await provider.getSigner();
      console.log("Signer Address:", await signer.getAddress());
    }
  }

  // Handle account change
  function handleAccountsChanged(accounts) {
    if (accounts.length === 0) {
      setWalletAddress('');
      console.log("Please connect to wallet");
    } else {
      setWalletAddress(accounts[0]);
    }
  }

  // Handle chain change
  function handleChainChanged(_chainId) {
    console.log("Chain changed to:", _chainId);
    window.location.reload();
  }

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
    <div className='bg-white dark:bg-zinc-800 grid place-items-center h-screen w-full'>
      <div className="bg-zinc-100 dark:bg-zinc-700 p-2 rounded-xl">
        <button
          onClick={connectWallet}
          className="bg-transparent p-3 hover:bg-zinc-200 dark:hover:bg-zinc-100/10 rounded-lg text-black dark:text-white"
        >
          Connect Wallet
        </button>
      </div>
      {walletAddress && (
        <h3 className="text-black dark:text-white mt-2">
          Wallet Address: {walletAddress}
        </h3>
      )}
    </div>
  );
};

export default ConnectWallet;
