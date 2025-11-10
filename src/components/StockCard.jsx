import React from 'react';
import { Link } from 'react-router-dom';

const StockCard = ({ stock, onAddToWatchlist }) => {
  const isPositive = stock.change >= 0;

  return (
    <div className="bg-white rounded-xl shadow-md p-6 hover:shadow-lg transition">
      <div className="flex justify-between items-start mb-4">
        <div>
          <Link to={`/stock/${stock.symbol}`} className="text-2xl font-bold text-gray-800 hover:text-blue-600">
            {stock.symbol}
          </Link>
          <p className="text-gray-600 text-sm mt-1">{stock.name}</p>
        </div>
        {onAddToWatchlist && (
          <button
            onClick={() => onAddToWatchlist(stock)}
            className="text-yellow-500 hover:text-yellow-600 text-xl"
            title="Add to Watchlist"
          >
            ⭐
          </button>
        )}
      </div>

      <div className="mb-4">
        <p className="text-3xl font-bold text-gray-800">${stock.price?.toFixed(2) || 'N/A'}</p>
        <div className={`flex items-center space-x-2 mt-2 ${isPositive ? 'text-success' : 'text-danger'}`}>
          <span>{isPositive ? '↑' : '↓'}</span>
          <span className="font-semibold">
            {isPositive ? '+' : ''}{stock.change?.toFixed(2) || '0.00'} ({isPositive ? '+' : ''}
            {stock.changePercent?.toFixed(2) || '0.00'}%)
          </span>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4 text-sm">
        <div>
          <p className="text-gray-500">Volume</p>
          <p className="font-semibold">{stock.volume?.toLocaleString() || 'N/A'}</p>
        </div>
        <div>
          <p className="text-gray-500">Market Cap</p>
          <p className="font-semibold">
            ${stock.marketCap ? (stock.marketCap / 1e9).toFixed(2) + 'B' : 'N/A'}
          </p>
        </div>
      </div>
    </div>
  );
};

export default StockCard;
