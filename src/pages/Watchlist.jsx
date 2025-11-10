import React, { useEffect, useState } from 'react';
import { useStock } from '../contexts/StockContext';
import StockCard from '../components/StockCard';
import { Link } from 'react-router-dom';
import StockChart from '../components/StockChart';

const Watchlist = () => {
  const { watchlist, removeFromWatchlist, getStockData, searchSymbols, getHistoricalData } = useStock();
  const [stocks, setStocks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [query, setQuery] = useState('');
  const [results, setResults] = useState([]);
  const [selected, setSelected] = useState(null);
  const [selectedHistory, setSelectedHistory] = useState([]);

  useEffect(() => {
    const fetchWatchlistData = async () => {
      if (watchlist.length === 0) {
        setStocks([]);
        setLoading(false);
        return;
      }

      const stocksData = await Promise.all(
        watchlist.map(async (stock) => {
          const data = await getStockData(stock.symbol);
          return { ...stock, ...data };
        })
      );

      setStocks(stocksData);
      setLoading(false);
    };

    fetchWatchlistData();
    const interval = setInterval(fetchWatchlistData, 30000); // Update every 30 seconds

    return () => clearInterval(interval);
  }, [watchlist, getStockData]);

  useEffect(() => {
    const run = async () => {
      if (!selected) return;
      const hist = await getHistoricalData(selected.symbol, '1d');
      setSelectedHistory(hist);
    };
    run();
  }, [selected, getHistoricalData]);

  const handleSearch = async (e) => {
    e.preventDefault();
    if (!query) return;
    const res = await searchSymbols(query);
    setResults(res);
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center h-64">
        <div className="text-xl text-gray-600">Loading...</div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-gray-800 mb-2">My Watchlist</h1>
          <p className="text-gray-600">Track your favorite stocks</p>
        </div>
      </div>

      <form onSubmit={handleSearch} className="bg-white dark:bg-gray-900 rounded-xl shadow-md p-4 flex items-center space-x-3">
        <input
          type="text"
          value={query}
          onChange={(e)=>setQuery(e.target.value)}
          placeholder="Search NSE indices or Crypto/Forex pairs (e.g., NIFTY, BTCUSD)"
          className="flex-1 px-4 py-2 border border-gray-300 dark:border-gray-700 rounded-lg bg-white dark:bg-gray-800 text-gray-800 dark:text-gray-200"
        />
        <button type="submit" className="px-6 py-2 bg-blue-600 text-white rounded-lg">Search</button>
      </form>

      {results.length > 0 && (
        <div className="bg-white dark:bg-gray-900 rounded-xl shadow-md p-4">
          <h3 className="text-lg font-semibold mb-2 text-gray-800 dark:text-gray-100">Results</h3>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
            {results.map((r)=> (
              <button key={r.symbol} onClick={()=>setSelected(r)} className="text-left p-4 border border-gray-200 dark:border-gray-800 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-800">
                <div className="font-bold text-gray-800 dark:text-gray-100">{r.symbol}</div>
                <div className="text-sm text-gray-600 dark:text-gray-300">{r.name}</div>
              </button>
            ))}
          </div>
        </div>
      )}

      {selected && (
        <div className="space-y-4">
          <div className="bg-white dark:bg-gray-900 rounded-xl shadow-md p-4 flex items-center justify-between">
            <div>
              <div className="text-xl font-bold text-gray-800 dark:text-gray-100">{selected.symbol}</div>
              <div className="text-sm text-gray-600 dark:text-gray-300">{selected.name}</div>
            </div>
            <button onClick={async()=>{
              const data = await getStockData(selected.symbol);
              setSelected({ ...selected, ...data });
            }} className="px-4 py-2 bg-blue-600 text-white rounded-lg">Load Details</button>
          </div>
          {selectedHistory.length>0 && (
            <StockChart data={selectedHistory} timeframe="1d" />
          )}
        </div>
      )}

      {stocks.length === 0 ? (
        <div className="bg-white rounded-xl shadow-md p-12 text-center">
          <div className="text-6xl mb-4">⭐</div>
          <h2 className="text-2xl font-bold text-gray-800 mb-2">Your Watchlist is Empty</h2>
          <p className="text-gray-600 mb-6">Start adding stocks to track them here</p>
          <Link
            to="/"
            className="inline-block px-6 py-3 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-lg font-semibold hover:from-blue-700 hover:to-purple-700 transition"
          >
            Browse Stocks
          </Link>
        </div>
      ) : (
        <>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {stocks.map((stock) => (
              <div key={stock.symbol} className="relative">
                <StockCard stock={stock} />
                <button
                  onClick={() => removeFromWatchlist(stock.symbol)}
                  className="absolute top-4 right-4 bg-red-500 text-white rounded-full w-8 h-8 flex items-center justify-center hover:bg-red-600 transition"
                  title="Remove from Watchlist"
                >
                  ×
                </button>
              </div>
            ))}
          </div>

          <div className="bg-white rounded-xl shadow-md p-6">
            <h2 className="text-xl font-bold text-gray-800 mb-4">Quick Actions</h2>
            <div className="flex space-x-4">
              <Link
                to="/calculator"
                className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition"
              >
                Predict All Stocks
              </Link>
              <Link
                to="/portfolio"
                className="px-6 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 transition"
              >
                Add to Portfolio
              </Link>
            </div>
          </div>
        </>
      )}
    </div>
  );
};

export default Watchlist;
