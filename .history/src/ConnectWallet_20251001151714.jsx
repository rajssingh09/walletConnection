import React, { useState, useEffect } from "react";
import { ethers } from "ethers";

const ConnectWallet = () => {
  const [walletAddress, setWalletAddress] = useState("");

  // 🔹 Always request permissions (forces popup)
  async function connectWallet() {
    if (window.ethereum) {
      try {
        // Always show popup
        await window.ethereum.request({
          method: "wallet_requestPermissions",
          params: [{ eth_accounts: {} }],
        });

        // Then request accounts
        const accounts = await window.ethereum.request({
          method: "eth_requestAccounts",
        });

        setWalletAddress(accounts[0]);

        // Setup ethers provider
        const provider =
          ethers.BrowserProvider !== undefined
            ? new ethers.BrowserProvider(window.ethereum) // ethers v6
            : new ethers.providers.Web3Provider(window.ethereum); // ethers v5

        const signer = await provider.getSigner();
        console.log("Signer Address:", await signer.getAddress());
      } catch (err) {
        console.error("Connection failed:", err);
      }
    } else {
      alert("MetaMask not detected. Please install it.");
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
