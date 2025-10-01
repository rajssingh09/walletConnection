import React, { useState, useEffect } from 'react';
import { ethers } from 'ethers';


const ConnectWallet=()=>{
  const [walletAddress,setWalletAddress]=useState();

  async function requestAccount() {
    console.log('Requesting account...');

    //  Check if Meta Mask Extension exists 
    if(window.ethereum) {
      console.log('detected');

      try {
      //const {chainId,url}=window.ethereum.request({chainId:31,url:"salafh"}) //paticular 
        const accounts = await window.ethereum.request({
          method: "eth_requestAccounts",
        });
        setWalletAddress(accounts[0]);
      
      } catch (error) {}
        console.log('Error connecting...');
      }
 else {
      alert('Meta Mask not detected');
    }
  }

  // Create a provider to interact with a smart contract
  async function connectWallet() {
    if(typeof window.ethereum !== 'undefined') {
      await requestAccount();

      const provider = new ethers.providers.Web3Provider(window.ethereum);
    }
  }
//handle Wallet/ Changing The Wallet Accounts..
  function handleAccountsChanged(){
    if(walletAddress==='undefined'){
      console.log("Please Connect to wallet");
    }
   const Account=window.ethereum.request({
    'method':"eth_requestsAccounts",
   })
   setWalletAddress(Account[0]);
  }
 
  //Handle the ChainID
  // function handleChaiChanged(newChainId){
  //  if(!chainId){
  //   console.log("ChainId Not Defined Or Select ChainId")
  //  }
  //  else{
  //    chainId=window.ethereum.request({
  //     chainId:newChainId
  //    })
  //   console.log("ChainId Selected", chainId);
  //  }
  // }

  useEffect(() => {
    if (window.ethereum) {
      window.ethereum.on('accountsChanged', handleAccountsChanged);
      // window.ethereum.on('chainChanged', handleChainChanged);

      return () => {
        window.ethereum.removeListener('accountsChanged', handleAccountsChanged);
        window.ethereum.removeListener('chainChanged', handleChainChanged);
      };
    }
  }, []);

}

  return (
    <div
      className= 'bg-white dark:bg-zinc-800 grid place-items-center h-screen w-full'
    >
      <div className="bg-zinc-100 dark:bg-zinc-700 p-2 rounded-xl">
        <button
          onClick={() =>connectWallet()}
          className="bg-transparent p-3 hover:bg-zinc-200 dark:hover:bg-zinc-100/10 rounded-lg text-black dark:text-white"
        >Connect Wallet
        </button>
      </div>
    <h3>
        Wallet Address: 0xaaaaa.cccc
      </h3>
    </div>     
  );
};

export default requestAccount