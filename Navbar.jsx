import React, { useContext } from 'react';
import Link from 'next/link';

export default function Navbar({ page }) {
  
  return (
    <nav className={`w-full z-20 px-20 py-2 flex justify-between items-center absolute top-0 left-0 ${page === "0"? 'bg-black/5 text-white' : 'bg-white text-slate-700'}`}>
      
      <div className='z-30 w-1/4'>
        <Link href="/">
          <img src="/logo.jpg" alt="logo" className='h-16 w-16 cursor-pointer' />
        </Link>
      </div>
      
      <div className='z-30 flex items-center w-1/2 justify-center'>
        <Link href="/culture" className='ml-4 px-2 py-1 hover:underline cursor-pointer'>
          <span>Culture & Heritage</span> 
        </Link>
        <Link href="/marketplace" className="ml-4 px-2 py-1 hover:underline cursor-pointer">
          <span>Marketplace</span>
        </Link>
        <Link href="/ethnolearn" className="ml-4 px-2 py-1 hover:underline cursor-pointer">
          <span>EthnoLearn</span>
        </Link>
      </div>
      <div className='z-30 flex items-center w-1/4 justify-end'>
        <Link href="/register" className="px-2 py-1 hover:underline cursor-pointer">
          <span className='inline-block py-2 px-4 rounded-xl bg-orange-400'>Register</span>
        </Link>
        <Link href="/login" className="ml-4 px-2 py-1 hover:underline cursor-pointer bg-blue-100/5">
          <span>Login</span>
        </Link>
      </div>
    </nav>
  );
}


      
