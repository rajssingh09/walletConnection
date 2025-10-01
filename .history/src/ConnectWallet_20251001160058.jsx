import React, { useEffect, useState } from "react";
import { ethers } from "ethers";
// import abi from "./abi.json";  // <-- Make sure you import your ABI here

const ConnectWallet = () => {
  const [walletAddress, setWalletAddress] = useState(null);
  const [chainId, setChainId] = useState(null);

  // 🔹 Function to connect wallet
  const connectWallet = async () => {
    try {
      if (!window.ethereum) {
        alert("MetaMask not installed!");
        return;
      }

      console.log("Requesting accounts...");
      const accounts = await window.ethereum.request({
        method: "eth_requestAccounts",
      });
      setWalletAddress(accounts[0]);

      const chainIdHex = await window.ethereum.request({
        method: "eth_chainId",
      });
      setChainId(parseInt(chainIdHex, 16));

      // 🔹 Setup ethers provider/signer
      const provider = new ethers.BrowserProvider(window.ethereum);
      const signer = await provider.getSigner();

      // Example contract (replace ABI & address with your own)
      const contractAddress = "0xCCC15B5CCAF92d34f3A99c2270920D3Fcf42c290";
      // const contract = new ethers.Contract(contractAddress, abi, signer);

      console.log("Connected:", accounts[0]);
      console.log("Chain ID:", parseInt(chainIdHex, 16));
      // console.log("Contract:", contract);

    } catch (error) {
      console.error("Error connecting:", error);
    }
  };

  // 🔹 Handle account change
  const handleAccountChange = (accounts) => {
    if (accou
