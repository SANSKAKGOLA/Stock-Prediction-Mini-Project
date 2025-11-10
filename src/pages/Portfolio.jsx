import React, { useState, useEffect } from 'react';
import { useStock } from '../contexts/StockContext';
import { Link } from 'react-router-dom';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';

const Portfolio = () => {
  const { portfolio, removeFromPortfolio, getStockData, addToPortfolio } = useStock();
  const [stocks, setStocks] = useState([]);
  const [portfolioValue, setPortfolioValue] = useState(0);
  const [totalInvested, setTotalInvested] = useState(0);
  const [loading, setLoading] = useState(true);
  const [showAddForm, setShowAddForm] = useState(false);
  const [newStock, setNewStock] = useState({ symbol: '', shares: '', purchasePrice: '' });

  useEffect(() => {
    const fetchPortfolioData = async () => {
      if (portfolio.length === 0) {
        setStocks([]);
        setLoading(false);
        return;
      }

      const stocksData = await Promise.all(
        portfolio.map(async (stock) => {
          const data = await getStockData(stock.symbol);
          const currentValue = data.price * stock.shares;
          const investedValue = stock.avgPrice * stock.shares;
          const profitLoss = currentValue - investedValue;
          const profitLossPercent = ((profitLoss / investedValue) * 100).toFixed(2);

          return {
            ...stock,
            ...data,
            currentValue,
            investedValue,
            profitLoss,
            profitLossPercent,
          };
        })
      );

      setStocks(stocksData);
      setPortfolioValue(stocksData.reduce((sum, s) => sum + s.currentValue, 0));
      setTotalInvested(stocksData.reduce((sum, s) => sum + s.investedValue, 0));
      setLoading(false);
    };

    fetchPortfolioData();
    const interval = setInterval(fetchPortfolioData, 30000);

    return () => clearInterval(interval);
  }, [portfolio, getStockData]);

  const handleAddStock = async (e) => {
    e.preventDefault();
    const stockData = await getStockData(newStock.symbol);
    addToPortfolio(
      { symbol: newStock.symbol, name: newStock.symbol, ...stockData },
      parseFloat(newStock.shares),
      parseFloat(newStock.purchasePrice)
    );
    setNewStock({ symbol: '', shares: '', purchasePrice: '' });
    setShowAddForm(false);
  };

  const totalProfitLoss = portfolioValue - totalInvested;
  const totalProfitLossPercent = totalInvested > 0 ? ((totalProfitLoss / totalInvested) * 100).toFixed(2) : 0;

  if (loading) {
    return (
      <div className="flex justify-center items-center h-64">
        <div className="text-xl text-gray-600">Loading...</div>
      </div>
    );
  }

  const chartData = stocks.map((stock) => ({
    name: stock.symbol,
    invested: stock.investedValue,
    current: stock.currentValue,
  }));

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-gray-800 mb-2">My Portfolio</h1>
          <p className="text-gray-600">Track your investments</p>
        </div>
        <button
          onClick={() => setShowAddForm(!showAddForm)}
          className="px-6 py-3 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-lg font-semibold hover:from-blue-700 hover:to-purple-700 transition"
        >
          + Add Stock
        </button>
      </div>

      {showAddForm && (
        <div className="bg-white rounded-xl shadow-md p-6">
          <h2 className="text-2xl font-bold text-gray-800 mb-4">Add Stock to Portfolio</h2>
          <form onSubmit={handleAddStock} className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Stock Symbol</label>
              <input
                type="text"
                value={newStock.symbol}
                onChange={(e) => setNewStock({ ...newStock, symbol: e.target.value.toUpperCase() })}
                required
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                placeholder="e.g., AAPL"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Shares</label>
              <input
                type="number"
                value={newStock.shares}
                onChange={(e) => setNewStock({ ...newStock, shares: e.target.value })}
                required
                min="0.01"
                step="0.01"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                placeholder="0.00"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Purchase Price</label>
              <input
                type="number"
                value={newStock.purchasePrice}
                onChange={(e) => setNewStock({ ...newStock, purchasePrice: e.target.value })}
                required
                min="0.01"
                step="0.01"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                placeholder="0.00"
              />
            </div>
            <div className="flex items-end">
              <button
                type="submit"
                className="w-full px-6 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition"
              >
                Add
              </button>
            </div>
          </form>
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="bg-white rounded-xl shadow-md p-6">
          <p className="text-gray-600 text-sm mb-2">Total Portfolio Value</p>
          <p className="text-3xl font-bold text-gray-800">${portfolioValue.toFixed(2)}</p>
        </div>
        <div className="bg-white rounded-xl shadow-md p-6">
          <p className="text-gray-600 text-sm mb-2">Total Invested</p>
          <p className="text-3xl font-bold text-gray-800">${totalInvested.toFixed(2)}</p>
        </div>
        <div className="bg-white rounded-xl shadow-md p-6">
          <p className="text-gray-600 text-sm mb-2">Total Profit/Loss</p>
          <p
            className={`text-3xl font-bold ${
              totalProfitLoss >= 0 ? 'text-success' : 'text-danger'
            }`}
          >
            {totalProfitLoss >= 0 ? '+' : ''}${totalProfitLoss.toFixed(2)}
          </p>
        </div>
        <div className="bg-white rounded-xl shadow-md p-6">
          <p className="text-gray-600 text-sm mb-2">Total Return %</p>
          <p
            className={`text-3xl font-bold ${
              totalProfitLoss >= 0 ? 'text-success' : 'text-danger'
            }`}
          >
            {totalProfitLossPercent >= 0 ? '+' : ''}
            {totalProfitLossPercent}%
          </p>
        </div>
      </div>

      {stocks.length > 0 && (
        <div className="bg-white rounded-xl shadow-md p-6">
          <h2 className="text-2xl font-bold text-gray-800 mb-4">Portfolio Distribution</h2>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={chartData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="name" />
              <YAxis />
              <Tooltip />
              <Legend />
              <Line type="monotone" dataKey="invested" stroke="#ef4444" name="Invested" />
              <Line type="monotone" dataKey="current" stroke="#10b981" name="Current Value" />
            </LineChart>
          </ResponsiveContainer>
        </div>
      )}

      {stocks.length === 0 ? (
        <div className="bg-white rounded-xl shadow-md p-12 text-center">
          <div className="text-6xl mb-4">💼</div>
          <h2 className="text-2xl font-bold text-gray-800 mb-2">Your Portfolio is Empty</h2>
          <p className="text-gray-600 mb-6">Start building your portfolio by adding stocks</p>
        </div>
      ) : (
        <div className="bg-white rounded-xl shadow-md overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50">
                <tr>
                  <th className="text-left py-4 px-6 font-semibold text-gray-700">Symbol</th>
                  <th className="text-left py-4 px-6 font-semibold text-gray-700">Shares</th>
                  <th className="text-left py-4 px-6 font-semibold text-gray-700">Avg Price</th>
                  <th className="text-left py-4 px-6 font-semibold text-gray-700">Current Price</th>
                  <th className="text-left py-4 px-6 font-semibold text-gray-700">Invested</th>
                  <th className="text-left py-4 px-6 font-semibold text-gray-700">Current Value</th>
                  <th className="text-left py-4 px-6 font-semibold text-gray-700">Profit/Loss</th>
                  <th className="text-left py-4 px-6 font-semibold text-gray-700">Actions</th>
                </tr>
              </thead>
              <tbody>
                {stocks.map((stock) => (
                  <tr key={stock.symbol} className="border-b border-gray-100 hover:bg-gray-50">
                    <td className="py-4 px-6">
                      <Link
                        to={`/stock/${stock.symbol}`}
                        className="font-semibold text-blue-600 hover:text-blue-700"
                      >
                        {stock.symbol}
                      </Link>
                    </td>
                    <td className="py-4 px-6">{stock.shares.toFixed(2)}</td>
                    <td className="py-4 px-6">${stock.avgPrice.toFixed(2)}</td>
                    <td className="py-4 px-6">${stock.price.toFixed(2)}</td>
                    <td className="py-4 px-6">${stock.investedValue.toFixed(2)}</td>
                    <td className="py-4 px-6">${stock.currentValue.toFixed(2)}</td>
                    <td
                      className={`py-4 px-6 font-semibold ${
                        stock.profitLoss >= 0 ? 'text-success' : 'text-danger'
                      }`}
                    >
                      {stock.profitLoss >= 0 ? '+' : ''}${stock.profitLoss.toFixed(2)} (
                      {stock.profitLossPercent >= 0 ? '+' : ''}
                      {stock.profitLossPercent}%)
                    </td>
                    <td className="py-4 px-6">
                      <button
                        onClick={() => removeFromPortfolio(stock.symbol)}
                        className="text-red-600 hover:text-red-700 font-semibold"
                      >
                        Remove
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
};

export default Portfolio;
