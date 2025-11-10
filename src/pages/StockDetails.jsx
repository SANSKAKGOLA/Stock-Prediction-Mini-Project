import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { useStock } from '../contexts/StockContext';
import StockChart from '../components/StockChart';

const StockDetails = () => {
  const { symbol } = useParams();
  const { getStockData, getHistoricalData, predictStockPrice, addToWatchlist } = useStock();
  const [stock, setStock] = useState(null);
  const [historicalData, setHistoricalData] = useState([]);
  const [predictedData, setPredictedData] = useState([]);
  const [timeframe, setTimeframe] = useState('1d');
  const [showPredictions, setShowPredictions] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      const stockData = await getStockData(symbol);
      setStock(stockData);

      const historical = await getHistoricalData(symbol, timeframe);
      setHistoricalData(historical);

      if (showPredictions) {
        const predictions = await predictStockPrice(symbol, 7);
        setPredictedData(predictions);
      }

      setLoading(false);
    };

    fetchData();
  }, [symbol, timeframe, showPredictions, getStockData, getHistoricalData, predictStockPrice]);

  if (loading) {
    return (
      <div className="flex justify-center items-center h-64">
        <div className="text-xl text-gray-600">Loading...</div>
      </div>
    );
  }

  if (!stock) {
    return <div className="text-center text-xl text-gray-600">Stock not found</div>;
  }

  const isPositive = stock.change >= 0;

  return (
    <div className="space-y-6">
      <div className="bg-white rounded-xl shadow-md p-6">
        <div className="flex justify-between items-start mb-6">
          <div>
            <h1 className="text-4xl font-bold text-gray-800 mb-2">{symbol}</h1>
            <p className="text-gray-600">Stock Details & Analysis</p>
          </div>
          <button
            onClick={() => addToWatchlist({ symbol, ...stock })}
            className="px-4 py-2 bg-yellow-500 text-white rounded-lg hover:bg-yellow-600 transition"
          >
            ⭐ Add to Watchlist
          </button>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          <div>
            <p className="text-gray-600 text-sm mb-1">Current Price</p>
            <p className="text-3xl font-bold text-gray-800">${stock.price?.toFixed(2)}</p>
          </div>
          <div>
            <p className="text-gray-600 text-sm mb-1">Change</p>
            <p className={`text-2xl font-bold ${isPositive ? 'text-success' : 'text-danger'}`}>
              {isPositive ? '+' : ''}{stock.change?.toFixed(2)} ({isPositive ? '+' : ''}
              {stock.changePercent?.toFixed(2)}%)
            </p>
          </div>
          <div>
            <p className="text-gray-600 text-sm mb-1">Volume</p>
            <p className="text-xl font-semibold text-gray-800">{stock.volume?.toLocaleString()}</p>
          </div>
          <div>
            <p className="text-gray-600 text-sm mb-1">Market Cap</p>
            <p className="text-xl font-semibold text-gray-800">
              ${(stock.marketCap / 1e9).toFixed(2)}B
            </p>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-md p-6">
        <h2 className="text-2xl font-bold text-gray-800 mb-4">Fundamentals</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          <div>
            <p className="text-gray-600 text-sm mb-1">P/E Ratio</p>
            <p className="text-xl font-semibold text-gray-800">{stock.pe?.toFixed(2)}</p>
          </div>
          <div>
            <p className="text-gray-600 text-sm mb-1">Dividend Yield</p>
            <p className="text-xl font-semibold text-gray-800">{stock.dividend?.toFixed(2)}%</p>
          </div>
          <div>
            <p className="text-gray-600 text-sm mb-1">52 Week High</p>
            <p className="text-xl font-semibold text-gray-800">${stock.high52?.toFixed(2)}</p>
          </div>
          <div>
            <p className="text-gray-600 text-sm mb-1">52 Week Low</p>
            <p className="text-xl font-semibold text-gray-800">${stock.low52?.toFixed(2)}</p>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-md p-6">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-2xl font-bold text-gray-800">Price Chart</h2>
          <div className="flex space-x-4">
            <div className="flex space-x-2">
              {['1d', '1w', '1m', '3m', '1y'].map((tf) => (
                <button
                  key={tf}
                  onClick={() => setTimeframe(tf)}
                  className={`px-4 py-2 rounded-lg transition ${
                    timeframe === tf
                      ? 'bg-blue-600 text-white'
                      : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                  }`}
                >
                  {tf}
                </button>
              ))}
            </div>
            <button
              onClick={() => setShowPredictions(!showPredictions)}
              className={`px-4 py-2 rounded-lg transition ${
                showPredictions
                  ? 'bg-green-600 text-white'
                  : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
              }`}
            >
              {showPredictions ? 'Hide' : 'Show'} Predictions
            </button>
          </div>
        </div>
        <StockChart
          data={historicalData}
          predictedData={showPredictions ? predictedData : null}
          timeframe={timeframe}
        />
      </div>
    </div>
  );
};

export default StockDetails;
