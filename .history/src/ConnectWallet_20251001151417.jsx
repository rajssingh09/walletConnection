import React, { useState, useEffect } from "react";
import { ethers } from "ethers";

const ConnectWallet = () => {
  const [walletAddress, setWalletAddress] = useState("");

  // 🔹 Check if wallet is already connected (no popup)
  async function checkIfWalletIsConnected() {
    if (window.ethereum) {
      try {
        const accounts = await window.ethereum.request({
          method: "eth_accounts",
        });
        if (accounts.length > 0) {
          setWalletAddress(accounts[0]);
        }
      } catch (err) {
        console.error("Error checking wallet connection:", err);
      }
    }
  }

  // 🔹 Request account with popup (first time)
  async function requestAccount() {
    if (window.ethereum) {
      try {
        const accounts = await window.ethereum.request({
          method: "eth_requestAccounts",
        });
        setWalletAddress(accounts[0]);
      } catch (err) {
        console.error("User rejected the request:", err);
      }
    } else {
      alert("MetaMask not detected. Please install it.");
    }
  }

  // 🔹 Force popup every time (re-request permission)
  async function forcePopupConnect() {
    if (window.ethereum) {
      try {
        const permissions = await window.ethereum.request({
          method: "wallet_requestPermissions",
          params: [{ eth_accounts: {} }],
        });
        console.log("Permissions:", permissions);
        requestAccount();
      } catch (err) {
        console.error("Permission request failed:", err);
      }
    }
  }

  // 🔹 Connect Wallet (with ethers provider)
  async function connectWallet() {
    if (typeof window.ethereum !== "undefined") {
      await requestAccount();
      const provider =
        ethers.BrowserProvider !== undefined
          ? new ethers.BrowserProvider(window.ethereum) // ethers v6
          : new ethers.providers.Web3Provider(window.ethereum); // ethers v5
      const signer = await provider.getSigner();
      console.log("Signer Address:", await signer.getAddress());
    }
  }

  // 🔹 Handle account change
  function handleAccountsChanged(accounts) {
    if (accounts.length === 0) {
      console.log("Please connect to MetaMask.");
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

  // 🔹 On component mount
  useEffect(() => {
    checkIfWalletIsConnected();
    if (window.ethereum) {
      window.ethereum.on("accountsChanged", handleAccountsChanged);
      window.ethereum.on("chainChanged", handleChainChanged);

      return () => {
        window.ethereum.removeListener(
          "accountsChanged",
          handleAccountsChanged
        );
        window.ethereum.removeListener("chainChanged", handleChainChanged);
      };
    }
  }, []);

  return (
    <div className="bg-white dark:bg-zinc-800 grid place-items-center h-screen w-full">
      <div className="bg-zinc-100 dark:bg-zinc-700 p-4 rounded-xl">
        {/* Normal Connect (popup only first time) */}
        <button
          onClick={connectWallet}
          className="bg-transparent p-3 hover:bg-zinc-200 dark:hover:bg-zinc-100/10 rounded-lg text-black dark:text-white"
        >
          Connect Wallet
        </button>

        {/* Force Popup Button (always asks permission) */}
        <button
          onClick={forcePopupConnect}
          className="ml-2 bg-blue-500 text-white p-3 rounded-lg hover:bg-blue-600"
        >
          Force Popup Connect
        </button>
      </div>

      <h3 className="mt-4 text-black dark:text-white">
        Wallet Address: {walletAddress ? walletAddress : "Not connected"}
      </h3>
    </div>
  );
};

export default ConnectWallet;
