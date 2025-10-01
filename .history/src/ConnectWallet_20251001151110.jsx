import React, { useState, useEffect } from "react";
import { ethers } from "ethers";

const ConnectWallet = () => {
  const [walletAddress, setWalletAddress] = useState("");

  // Request account
  async function requestAccount() {
    console.log("Requesting account...");
    if (window.ethereum) {
      console.log("MetaMask detected ✅");
      try {
        const accounts = await window.ethereum.request({
          method: "eth_requestAccounts",
        });
        setWalletAddress(accounts[0]);
      } catch (error) {
        console.error("Error connecting...", error);
      }
    } else {
      alert("MetaMask not detected ❌");
    }
  }

  // Connect wallet
  async function connectWallet() {
    if (typeof window.ethereum !== "undefined") {
      await requestAccount();
      const provider = new ethers.BrowserProvider(window.ethereum); // ethers v6
      const signer = await provider.getSigner();
      console.log("Signer Address:", await signer.getAddress());
    }
  }

  // Handle account change
  async function handleAccountsChanged(accounts) {
    if (accounts.length === 0) {
      console.log("Please connect to MetaMask.");
      setWalletAddress("");
    } else {
      setWalletAddress(accounts[0]);
    }
  }

  // Handle chain change
  function handleChainChanged(chainId) {
    console.log("Connected to chain:", chainId);
    window.location.reload();
  }

  useEffect(() => {
    if (window.ethereum) {
      window.ethereum.on("accountsChanged", handleAccountsChanged);
      window.ethereum.on("chainChanged", handleChainChanged);

      return () => {
        window.ethereum.removeListener("accountsChanged", handleAccountsChanged);
        window.ethereum.removeListener("chainChanged", handleChainChanged);
      };
    }
  }, []);

  return (
    <div className="bg-white dark:bg-zinc-800 grid place-items-center h-screen w-full">
      <div className="bg-zinc-100 dark:bg-zinc-700 p-2 rounded-xl">
        <button
          onClick={connectWallet}
          className="bg-transparent p-3 hover:bg-zinc-200 dark:hover:bg-zinc-100/10 rounded-lg text-black dark:text-white"
        >
          Connect Wallet
        </button>
      </div>
      <h3 className="mt-4 text-black dark:text-white">
        Wallet Address: {walletAddress ? walletAddress : "Not connected"}
      </h3>
    </div>
  );
};

export default ConnectWallet;
