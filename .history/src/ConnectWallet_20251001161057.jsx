const connectWallet = async () => {
  try {
    if (!window.ethereum) {
      alert("MetaMask not installed!");
      return;
    }

    // Always request accounts (this triggers popup if locked/not connected)
    const accounts = await window.ethereum.request({ method: "eth_requestAccounts" });
    
    if (accounts.length === 0) {
      console.log("No accounts found. Wallet might still be locked.");
      setWalletAddress(null);
      return;
    }

    setWalletAddress(accounts[0]);

    // Get the current chain ID
    const chainIdHex = await window.ethereum.request({ method: "eth_chainId" });
    setChainId(parseInt(chainIdHex, 16));

  } catch (error) {
    if (error.code === 4001) {
      console.log("User rejected the connection request.");
    } else {
      console.error("Error connecting:", error);
    }
  }
};
