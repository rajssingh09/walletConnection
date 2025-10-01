import React, { useState, useEffect } from "react";
import { ethers } from "ethers";

const ConnectWallet = () => {
  const [walletAddress, setWalletAddress] = useState("");

  // 🔹 Single unified function
  async function connectWallet() {
    if (!window.ethereum) {
      alert("MetaMask not detected. Please install it.");
      return;
    }

    try {
      // Force popup every time
      await window.ethereum.request({
        method: "wallet_requestPermissions",
        params: [{ eth_accounts: {} }],
      });

      // Request accounts (popup should show if locked / disconnected)
      const accounts = await window.ethereum.request({
        method: "eth_requestAccounts",
      });

      if (accounts.length > 0) {
        setWalletAddress(accounts[0]);

        // Setup ethers provider depending on version
        let provider;
        if (ethers.BrowserProvider) {
          // ethers v6
          provider = new ethers.BrowserProvider(window.ethereum);
        } else {
          // ethers v5
          provider = new ethers.providers.Web3Provider(window.ethereum);
        }

        const signer = await provider.getSigner();
        console.log("Connected:", await signer.getAddress());
      }
    } catch (err) {
      console.error("MetaMask connection failed:", err);
    }
  }

  // 🔹 Handle account change
  function handleAccountsChanged(accounts) {
    if (accounts.length === 0) {
      setWalletAddress("");
    } else {
      setWalletAddress(accounts[0]);
    }
  }

  // 🔹 Handle chain change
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
      <div className="bg-zinc-100 dark:bg-zinc-700 p-4 rounded-xl">
        <button
          onClick={connectWallet}
          className="bg-blue-500 text-white px-4 py-2 rounded-lg hover:bg-blue-600"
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
