import React, { useEffect, useState } from 'react';
import { ethers } from 'ethers';

const ConnectWallet = () => {
  const [walletAccount, setWalletAccount] = useState('');
  const [chainId, setChainId] = useState(null);

  // 🔹 Connect Wallet
  const ConnecttoWallet = async () => {
    try {
      if (!window.ethereum) {
        alert("MetaMask not installed!");
        return;
      }

      // Request accounts
      const accounts = await window.ethereum.request({
        method: 'eth_requestAccounts',
      });
      const account = accounts[0];
      setWalletAccount(account);

      // Get chainId
      const chainIdHex = await window.ethereum.request({
        method: 'eth_chainId',
      });
      setChainId(parseInt(chainIdHex, 16));

      // Setup ethers provider + signer
      const provider = new ethers.providers.Web3Provider(window.ethereum);
      const signer = provider.getSigner();

      console.log("Connected account:", account);
      console.log("Chain ID:", parseInt(chainIdHex, 16));
      console.log("Signer:", signer);

    } catch (error) {
      console.error("Error in Wallet Connection", error);
    }
  };

  // 🔹 Handle account change
  const handleAccountChange = async (accounts) => {
    if (accounts.length > 0) {
      setWalletAccount(accounts[0]);
    } else {
      setWalletAccount('');
    }
  };

  // 🔹 Handle chain change
  const handleChainChange = async (chainIdHex) => {
    setChainId(parseInt(chainIdHex, 16));
  };

  // 🔹 Setup listeners
  useEffect(() => {
    if (window.ethereum) {
      window.ethereum.on("accountsChanged", handleAccountChange);
      window.ethereum.on("chainChanged", handleChainChange);

      return () => {
        window.ethereum.removeListener("accountsChanged", handleAccountChange);
        window.ethereum.removeListener("chainChanged", handleChainChange);
      };
    }
  }, []);

  return (
    <div className='flex bg-zinc-900 h-screen w-screen items-center justify-center'>
      <div className='flex p-2 bg-zinc-400 rounded-lg'>
        <button onClick={ConnecttoWallet} className="px-4 py-2 bg-blue-600 text-white rounded-md">
          {walletAccount ? `Connected: ${walletAccount.slice(0, 6)}...` : "Connect Wallet"}
        </button>
      </div>
      {chainId && (
        <p className="text-white mt-4">Connected to Chain ID: {chainId}</p>
      )}
    </div>
  );
};

export default ConnectWallet;
