import React, { useEffect, useState } from "react";
import { ethers } from "ethers";
// import abi from "./abi.json";  // <-- Import your contract ABI if needed

const ConnectWallet = () => {
  const [walletAddress, setWalletAddress] = useState(null);
  const [chainId, setChainId] = useState(null);

  // 🔑 Function to connect wallet
  const connectWallet = async () => {
    try {
      if (!window.ethereum) {
        alert("MetaMask not installed!");
        return;
      }

      // Always request accounts → triggers popup if locked/not connected
      const accounts = await window.ethereum.request({
        method: "eth_requestAccounts",
      });

      if (accounts.length === 0) {
        console.log("No accounts found. Wallet might be locked.");
        setWalletAddress(null);
        return;
      }

      setWalletAddress(accounts[0]);

      // Get chainId
      const chainIdHex = await window.ethereum.request({
        method: "eth_chainId",
      });
      setChainId(parseInt(chainIdHex, 16));
    } catch (error) {
      if (error.code === 4001) {
        // User rejected connection
        console.log("User rejected connection request.");
      } else {
        console.error("Error connecting:", error);
      }
    }
  };

  // 🔄 Handle account change
  const handleAccountChange = (accounts) => {
    if (accounts.length > 0) {
      setWalletAddress(accounts[0]);
    } else {
      setWalletAddress(null);
    }
  };

  // 🔄 Handle chain change
  const handleChainChange = (chainIdHex) => {
    setChainId(parseInt(chainIdHex, 16));
    // Reload to avoid stale network data
    window.location.reload();
  };

  // 📡 Setup listeners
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
    <div className="flex flex-col items-center justify-center bg-zinc-500 h-screen w-screen">
      <button
        className="px-6 py-2 bg-zinc-700 text-white rounded-lg hover:bg-zinc-800"
        onClick={connectWallet}
      >
        {walletAddress
          ? `Connected: ${walletAddress.slice(0, 6)}...${walletAddress.slice(-4)}`
          : "Connect Wallet"}
      </button>

      {walletAddress && (
        <p className="mt-4 text-white">
          Wallet Address: {walletAddress}
        </p>
      )}

      {chainId && (
        <p className="mt-2 text-white">
          Connected to Chain ID: {chainId}
        </p>
      )}
    </div>
  );
};

export default ConnectWallet;
