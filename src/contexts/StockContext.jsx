import React, { createContext, useContext, useState } from 'react';
import axios from 'axios';

const StockContext = createContext();

export const useStock = () => {
  const context = useContext(StockContext);
  if (!context) {
    throw new Error('useStock must be used within a StockProvider');
  }
  return context;
};

export const StockProvider = ({ children }) => {
  const [watchlist, setWatchlist] = useState([]);
  const [portfolio, setPortfolio] = useState([]);
  const nseIndices = [
    { symbol: 'SENSEX', name: 'BSE Sensex' },
    { symbol: 'NIFTY', name: 'Nifty 50' },
    { symbol: 'BANKNIFTY', name: 'Nifty Bank' },
    { symbol: 'MIDCAP100', name: 'Nifty Midcap 100' },
  ];
  const cryptoPairs = [
    { symbol: 'BTCUSD', name: 'Bitcoin / USD' },
    { symbol: 'ETHUSD', name: 'Ethereum / USD' },
    { symbol: 'EURUSD', name: 'Euro / USD' },
    { symbol: 'USDJPY', name: 'USD / JPY' },
  ];

  // Mock API - In production, replace with real API
  const getStockData = async (symbol) => {
    // Simulate API call
    return {
      symbol,
      price: Math.random() * 1000 + 50,
      change: (Math.random() - 0.5) * 10,
      changePercent: (Math.random() - 0.5) * 5,
      volume: Math.floor(Math.random() * 10000000),
      marketCap: Math.random() * 1000000000,
      pe: Math.random() * 50 + 10,
      dividend: Math.random() * 5,
      high52: Math.random() * 1500 + 500,
      low52: Math.random() * 500 + 50,
    };
  };

  const getHistoricalData = async (symbol, timeframe = '1d') => {
    // Generate mock historical data
    const data = [];
    const basePrice = Math.random() * 1000 + 50;
    let currentPrice = basePrice;

    for (let i = 0; i < 30; i++) {
      const change = (Math.random() - 0.5) * 20;
      currentPrice = Math.max(10, currentPrice + change);
      const open = currentPrice - (Math.random() - 0.5) * 10;
      const high = Math.max(open, currentPrice) + Math.random() * 5;
      const low = Math.min(open, currentPrice) - Math.random() * 5;
      const close = currentPrice;

      data.push({
        date: new Date(Date.now() - (30 - i) * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
        open,
        high,
        low,
        close,
        volume: Math.floor(Math.random() * 10000000),
      });
    }

    return data;
  };

  const predictStockPrice = async (symbol, days = 7) => {
    // Mock prediction algorithm
    const historical = await getHistoricalData(symbol);
    const lastPrice = historical[historical.length - 1].close;
    const predictions = [];

    for (let i = 1; i <= days; i++) {
      const trend = (Math.random() - 0.45) * 2; // Slight upward bias
      const predictedPrice = lastPrice * (1 + trend * 0.01 * i);
      predictions.push({
        date: new Date(Date.now() + i * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
        price: predictedPrice,
        confidence: 90 + Math.random() * 6,
      });
    }

    return predictions;
  };

  const searchSymbols = async (query) => {
    const q = query.toUpperCase();
    const list = [...nseIndices, ...cryptoPairs];
    return list.filter((s) => s.symbol.includes(q) || s.name.toUpperCase().includes(q));
  };

  const addToWatchlist = (stock) => {
    setWatchlist((prev) => {
      if (prev.find((s) => s.symbol === stock.symbol)) return prev;
      return [...prev, stock];
    });
  };

  const removeFromWatchlist = (symbol) => {
    setWatchlist((prev) => prev.filter((s) => s.symbol !== symbol));
  };

  const addToPortfolio = (stock, shares, purchasePrice) => {
    setPortfolio((prev) => {
      const existing = prev.find((s) => s.symbol === stock.symbol);
      if (existing) {
        return prev.map((s) =>
          s.symbol === stock.symbol
            ? { ...s, shares: s.shares + shares, avgPrice: (s.avgPrice * s.shares + purchasePrice * shares) / (s.shares + shares) }
            : s
        );
      }
      return [...prev, { ...stock, shares, purchasePrice, avgPrice: purchasePrice }];
    });
  };

  const removeFromPortfolio = (symbol) => {
    setPortfolio((prev) => prev.filter((s) => s.symbol !== symbol));
  };

  return (
    <StockContext.Provider
      value={{
        getStockData,
        getHistoricalData,
        predictStockPrice,
        searchSymbols,
        nseIndices,
        cryptoPairs,
        watchlist,
        portfolio,
        addToWatchlist,
        removeFromWatchlist,
        addToPortfolio,
        removeFromPortfolio,
      }}
    >
      {children}
    </StockContext.Provider>
  );
};
