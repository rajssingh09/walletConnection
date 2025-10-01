import React, { useEffect, useState } from 'react'
import { ethers } from 'ethers'

const ConnectWallet = () => {
const [walletAccount,setWalletAccount]=useState('');

const ConnecttoWallet=()=>{
   try{
    if(!window.ethereum){
      alert("Connect To Metamask wallet");
    console.log("Connect To Metamask Wallet");
    }
    else{
    const accounts=window.ethereum.request({
      method:'eth_requestAccounts'
    })
     const Account=accounts[0];
    setWalletAccount(Account);
  const chainIdHex=window.ethereum.request({
    method:'eth_chainId'
  })
const chainId=parseInt(chainIdHex,16);
// const provider= new ethers.providers.Web3Provider(web3.currentProvider);
// const signer=provider.getsigner();
    }

   }catch(error){
    return 
    alert("Error in Wallet Connection");
    console.log("Error In Wallet Connnection",error);
   }
  const handleAccountChange = async(setWeb3State)=>{
    window.location.reload();
    const accounts = await window.ethereum.request({
        method:'eth_requestAccounts'
    })
    const selectedAccount = accounts[0];
    setWeb3State((prevState)=>({...prevState,selectedAccount}))
}
const handleChainId = async(setWeb3State)=>{
    window.location.reload();
    const chainIdHex = await window.ethereum.request({
        method:'eth_chainId'
    })
   const chainId=parseInt(chainIdHex,16);
   setWeb3State((prevState)=>({...prevState,chainId}))

  }

useEffect({
useEffect(() => {
        if (window.ethereum) {
            const handleAccountChange = (accounts) => {
                // When the user changes account, update the state
                if (accounts.length > 0) {
                    setWeb3State(prevState => ({ ...prevState, selectedAccount: accounts[0] }));
                    console.log("Account changed to:", accounts[0]);
                } else {
                    // Handle case where user disconnects all accounts
                    setWeb3State({ p rovider: null, signer: null, contract: null, selectedAccount: null, chainId: null });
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
})
  }
  return (
    <div className='flex bg-zinc-900 h-screen w-screen items-center justify-center'>
      <div className='flex p-2 bg-zinc-400 h-10 w-1/10'>
        <button onClick={ConnecttoWallet}>
          Connect Wallet
        </button>
      </div>
    </div>
  )
}

export default ConnectWallet