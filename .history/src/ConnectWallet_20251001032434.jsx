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
    window.location.reload(); // Reload the page on network change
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
    <div style={{ padding: '20px', border: '1px solid #ccc', borderRadius: '10px', width: '400px', margin: '50px auto' }}>
      <h2>MetaMask Wallet Integration</h2>
      {walletAddress ? (
        <p><strong>Connected Wallet:</strong> {walletAddress}</p>
      ) : (
        <button onClick={connectWallet} style={{ padding: '10px 20px', cursor: 'pointer' }}>
          Connect Wallet
        </button>
      )}
      {error && <p style={{ color: 'red' }}>{error}</p>}
    </div>
  );
};

export default WalletConnect;
