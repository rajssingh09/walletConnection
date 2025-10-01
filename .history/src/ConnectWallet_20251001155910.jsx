import React, { useEffect, useState } from 'react'
 import {ethers} from "ethers"
const ConnectWallet = () => {
 
const Wallet = async()=>{
const [walletaddress,setWalletAddress]=useState();

  try{
        //metamask installation check
        if(!window.ethereum){
            throw new Error("Metamask is not installed")
        }
        const accounts = await window.ethereum.request({
            method:'eth_requestAccounts'
        })
        const selectedAccount = accounts[0];
        setWalletAddress(selectedAccount);

        const chainIdHex = await window.ethereum.request({
            method:'eth_chainId'
        })
        const chainId = parseInt(chainIdHex,16);
        const provdier = new ethers.BrowserProvider(window.ethereum)
        const signer = await provdier.getSigner()
        const contractAddress = "0xCCC15B5CCAF92d34f3A99c2270920D3Fcf42c290";

        const contractInstance = new ethers.Contract(contractAddress,abi,signer)
        return {contractInstance,selectedAccount,chainId}
    }catch(error){
        console.error(error)
        throw new Error
    
const handleAccountChange = async(setWeb3State)=>{
    const accounts = await window.ethereum.request({
        method:'eth_requestAccounts'
    })
    const selectedAccount = accounts[0];
    setWeb3State((prevState)=>({...prevState,selectedAccount}))
}


handleChainChange = async(setWeb3State)=>{
    const chainIdHex = await window.ethereum.request({
        method:'eth_chainId'
    })
    const chainId = parseInt(chainIdHex,16);
    setWeb3State((prevState)=>({...prevState,chainId}))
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


 }
    
  
} 
  return (
    <div className='flex items-center justify-center bg-zinc-500 h-screen w-screen'>
      <div className='h-10 w-1/7 p-2 bg-zinc-400 hover:bg-zinc-700 rounded-2xl'>
        <button 
        className='px-4 bg-transparent text-xl hover:bg-zinc-500 '
        onClick={Wallet}>
         connect wallet
        </button>
      </div>
    </div>
  )
}

export default ConnectWallet