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
const provider=ethers.providers.Web3Provider(window.ethereum);
const signer=provider.getsigner();
    }
}catch(error){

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

useEffect(() => { if (window.ethereum)
 { window.ethereum.on("accountsChanged", handleAccountChange); 
  window.ethereum.on("chainChanged", handleChainChange); 
  return () =>
     { window.ethereum.removeListener("accountsChanged", handleAccountChange); 
    window.ethereum.removeListener("chainChanged", handleChainChange); }; 
} 
}, []);
            

  }
  return (
    <div className='flex bg-zinc-900 h-screen w-screen items-center justify-center'>
      <div className='flex p-2 bg-zinc-400 h-10 w-1/10'>
        <button onClick={ConnecttoWallet}>
          Connect Wallet
        </button>
      <div className='flex p-2 bg-zinc-600'>
        <h2 >
        Address Wallet: {walletAccount}</h2>
      </div>
      </div>
    </div>
  )
}

export default ConnectWallet