import React, { useState, useEffect } from 'react';
import { useStock } from '../contexts/StockContext';
import StockCard from '../components/StockCard';

const Dashboard = () => {
  const { getStockData, addToWatchlist } = useStock();
  const [popularStocks, setPopularStocks] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchStocks = async () => {
      const symbols = ['AAPL', 'GOOGL', 'MSFT', 'AMZN', 'TSLA', 'META'];
      const stocks = await Promise.all(
        symbols.map(async (symbol) => {
          const data = await getStockData(symbol);
          return { symbol, name: symbol, ...data };
        })
      );
      setPopularStocks(stocks);
      setLoading(false);
    };

    fetchStocks();
  }, [getStockData]);

  if (loading) {
    return (
      <div className="flex justify-center items-center h-64">
        <div className="text-xl text-gray-600">Loading...</div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-gray-800 dark:text-gray-100 mb-2">Dashboard</h1>
        <p className="text-gray-600 dark:text-gray-300">Monitor your stocks and predictions</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {popularStocks.map((stock) => (
          <StockCard key={stock.symbol} stock={stock} onAddToWatchlist={addToWatchlist} />
        ))}
      </div>

      <div className="bg-white dark:bg-gray-900 rounded-xl shadow-md p-6">
        <h2 className="text-2xl font-bold text-gray-800 dark:text-gray-100 mb-4">Quick Actions</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <a
            href="/calculator"
            className="bg-gradient-to-r from-blue-600 to-purple-600 text-white p-6 rounded-lg hover:from-blue-700 hover:to-purple-700 transition text-center"
          >
            <div className="text-4xl mb-2">🔮</div>
            <div className="font-semibold">Prediction Calculator</div>
          </a>
          <a
            href="/watchlist"
            className="bg-gradient-to-r from-yellow-400 to-orange-500 text-white p-6 rounded-lg hover:from-yellow-500 hover:to-orange-600 transition text-center"
          >
            <div className="text-4xl mb-2">⭐</div>
            <div className="font-semibold">Watchlist</div>
          </a>
          <a
            href="/portfolio"
            className="bg-gradient-to-r from-green-500 to-teal-600 text-white p-6 rounded-lg hover:from-green-600 hover:to-teal-700 transition text-center"
          >
            <div className="text-4xl mb-2">💼</div>
            <div className="font-semibold">Portfolio</div>
          </a>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
