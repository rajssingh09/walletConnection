import React, { useState } from "react";

const ConnectWallet = () => {
  const [walletAddress, setWalletAddress] = useState("");

  async function connectWallet() {
    if (!window.ethereum) {
      alert("MetaMask not detected!");
      return;
    }

    try {
      console.log("Requesting accounts...");
      const accounts = await window.ethereum.request({
        method: "eth_requestAccounts",
      });
      console.log("Accounts:", accounts);
      setWalletAddress(accounts[0]);
    } catch (err) {
      console.error("Error connecting:", err);
    }
  }

  return (
    <div className="grid place-items-center h-screen w-full bg-gray-100">
      <button
        onClick={connectWallet}
        className="bg-blue-500 text-white px-4 py-2 rounded-lg hover:bg-blue-600"
      >
        Connect Wallet
      </button>

      <h3 className="mt-4">
        Wallet Address: {walletAddress ? walletAddress : "Not connected"}
      </h3>
    </div>
  );
};

export default ConnectWallet;
