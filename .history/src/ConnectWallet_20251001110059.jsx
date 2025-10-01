import React, { useState, useEffect } from 'react';
import { ethers } from 'ethers';

const WalletConnect = () => {
  onst [walletAddress, setWalletAddress] = useState("");

  
  const WalletConnect=async()=>{
  
    if(!window.ethereum){
      console.log("")
    <send className="status"></send>
    }
  //const 
  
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

export default WalletConnect;
