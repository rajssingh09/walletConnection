// Make sure to have ethers installed: npm install ethers
import React, { useEffect, useState } from 'react';
import { ethers } from "ethers";

// IMPORTANT: You need to define your contract's ABI.
// Usually, you would import it from a JSON file.
// For example: import contractABI from "./YourContractABI.json";
const abi = [
    // Paste your contract's ABI array here
    // e.g., "function greet() view returns (string)",
];
const contractAddress = "0xCCC15B5CCAF92d34f3A99c2270920D3Fcf42c290";

const ConnectWallet = () => {
    // 1. State is defined at the top level of the component.
    // This state will hold all the important web3 objects.
    const [web3State, setWeb3State] = useState({
        provider: null,
        signer: null,
        contract: null,
        selectedAccount: null,
        chainId: null
    });

    // 2. The connection logic is now in a function that updates the component's state.
    const connectWallet = async () => {
        try {
            // Check if MetaMask is installed
            if (!window.ethereum) {
                throw new Error("MetaMask is not installed. Please install it to use this app.");
            }

            // Request account access
            const accounts = await window.ethereum.request({
                method: 'eth_requestAccounts'
            });
            const selectedAccount = accounts[0];

            // Get provider, signer, and contract instance
            const provider = new ethers.BrowserProvider(window.ethereum);
            const signer = await provider.getSigner();
            const contractInstance = new ethers.Contract(contractAddress, abi, signer);

            // Get the network chain ID
            const chainIdHex = await window.ethereum.request({ method: 'eth_chainId' });
            const chainId = parseInt(chainIdHex, 16);

            // 3. Update the state with all the web3 objects
            setWeb3State({
                provider,
                signer,
                contract: contractInstance,
                selectedAccount,
                chainId
            });

            console.log("Wallet connected successfully!");
            console.log("Connected Account:", selectedAccount);

        } catch (error) {
            console.error("Error connecting wallet:", error);
            // Optionally, provide user feedback here (e.g., using an alert or a state variable)
        }
    };

    // 4. useEffect is at the top level to handle account and chain changes.
    useEffect(() => {
        if (window.ethereum) {
            const handleAccountChange = (accounts) => {
                // When the user changes account, update the state
                if (accounts.length > 0) {
                    setWeb3State(prevState => ({ ...prevState, selectedAccount: accounts[0] }));
                    console.log("Account changed to:", accounts[0]);
                } else {
                    // Handle case where user disconnects all accounts
                    setWeb3State({ provider: null, signer: null, contract: null, selectedAccount: null, chainId: null });
                    console.log("Wallet disconnected.");
                }
            };

            const handleChainChange = () => {
                // Reloading the page is the recommended way to handle chain changes
                window.location.reload();
            };

            // Add listeners for account and network changes
            window.ethereum.on("accountsChanged", handleAccountChange);
            window.ethereum.on("chainChanged", handleChainChange);

            // 5. Cleanup function to remove listeners when the component unmounts
            return () => {
                window.ethereum.removeListener("accountsChanged", handleAccountChange);
                window.ethereum.removeListener("chainChanged", handleChainChange);
            };
        }
    }, []); // Empty dependency array ensures this runs only once on mount

    return (
        <div className='flex flex-col items-center justify-center bg-zinc-500 h-screen w-screen text-white'>
            <div className='h-10 w-auto p-2 bg-zinc-400 hover:bg-zinc-700 rounded-2xl'>
                <button
                    className='px-4 bg-transparent text-xl'
                    onClick={connectWallet}>
                    {/* Display address if connected, otherwise show "Connect Wallet" */}
                    {web3State.selectedAccount ? `Connected: ${web3State.selectedAccount.substring(0, 6)}...${web3State.selectedAccount.substring(38)}` : "Connect Wallet"}
                </button>
            </div>
            {web3State.selectedAccount && (
                <div className="mt-4 text-lg">
                    <p>Welcome, your wallet is connected!</p>
                    <p>Chain ID: {web3State.chainId}</p>
                </div>
            )}
        </div>
    );
}

export default ConnectWallet;