import React, { useState } from 'react';
import { Outlet } from 'react-router-dom';
import Header from './Header';
import Sidebar from './Sidebar';
import Footer from './Footer';

const Layout = () => {
  const [marketTab, setMarketTab] = useState('NSE');

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-950">
      <Header />
      <div className="border-b border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900">
        <div className="container mx-auto px-4 py-3">
          <div className="flex items-center space-x-3">
            <div className="bg-gray-100 dark:bg-gray-800 rounded-full p-1 inline-flex">
              <button
                onClick={()=>setMarketTab('NSE')}
                className={`px-4 py-1 rounded-full text-sm font-medium ${marketTab==='NSE'?'bg-white dark:bg-gray-700 shadow text-gray-900 dark:text-gray-100':'text-gray-600 dark:text-gray-300'}`}
              >
                NSE
              </button>
              <button
                onClick={()=>setMarketTab('Crypto')}
                className={`px-4 py-1 rounded-full text-sm font-medium ${marketTab==='Crypto'?'bg-white dark:bg-gray-700 shadow text-gray-900 dark:text-gray-100':'text-gray-600 dark:text-gray-300'}`}
              >
                Crypto / Forex
              </button>
            </div>
            <div className="text-sm text-gray-600 dark:text-gray-300">
              {marketTab==='NSE' ? 'Sensex, Nifty, Bank Nifty, Midcap 100' : 'BTC/USD, ETH/USD, EUR/USD, USD/JPY'}
            </div>
          </div>
        </div>
      </div>
      <div className="flex">
        <Sidebar />
        <main className="flex-1 p-6">
          <Outlet />
        </main>
      </div>
      <Footer />
    </div>
  );
};

export default Layout;
