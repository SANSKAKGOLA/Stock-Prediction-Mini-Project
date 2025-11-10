import React, { useState, useEffect } from 'react';
import { useStock } from '../contexts/StockContext';
import { LineChart, Line, AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';
import { format, subDays, parseISO } from 'date-fns';

const ProfitLossHistory = () => {
  const { portfolio, getStockData } = useStock();
  const [history, setHistory] = useState([]);
  const [timeframe, setTimeframe] = useState('30');
  const [selectedStock, setSelectedStock] = useState('all');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const generateHistory = async () => {
      setLoading(true);
      
      if (portfolio.length === 0) {
        setHistory([]);
        setLoading(false);
        return;
      }

      const days = parseInt(timeframe);
      const historyData = [];
      const stocks = selectedStock === 'all' ? portfolio : portfolio.filter(p => p.symbol === selectedStock);

      for (let i = days; i >= 0; i--) {
        const date = subDays(new Date(), i);
        const dateStr = format(date, 'yyyy-MM-dd');

        let totalValue = 0;
        let totalInvested = 0;

        for (const stock of stocks) {
          const stockData = await getStockData(stock.symbol);
          // Simulate historical price variation
          const priceVariation = 1 + (Math.random() - 0.5) * 0.1 * (days - i) / days;
          const historicalPrice = stockData.price * priceVariation;
          
          totalValue += historicalPrice * stock.shares;
          totalInvested += stock.avgPrice * stock.shares;
        }

        const profitLoss = totalValue - totalInvested;
        const profitLossPercent = totalInvested > 0 ? (profitLoss / totalInvested) * 100 : 0;

        historyData.push({
          date: dateStr,
          dateFormatted: format(date, 'MMM dd'),
          value: totalValue,
          invested: totalInvested,
          profitLoss,
          profitLossPercent,
        });
      }

      setHistory(historyData);
      setLoading(false);
    };

    generateHistory();
  }, [portfolio, timeframe, selectedStock, getStockData]);

  if (loading) {
    return (
      <div className="flex justify-center items-center h-64">
        <div className="text-xl text-gray-600">Loading...</div>
      </div>
    );
  }

  const totalProfitLoss = history.length > 0 ? history[history.length - 1].profitLoss : 0;
  const totalProfitLossPercent =
    history.length > 0 ? history[history.length - 1].profitLossPercent : 0;

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-gray-800 mb-2">Profit/Loss History</h1>
          <p className="text-gray-600">Track your investment performance over time</p>
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-md p-6">
        <div className="flex flex-wrap gap-4 mb-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Timeframe</label>
            <select
              value={timeframe}
              onChange={(e) => setTimeframe(e.target.value)}
              className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
            >
              <option value="7">Last 7 Days</option>
              <option value="30">Last 30 Days</option>
              <option value="90">Last 90 Days</option>
              <option value="180">Last 6 Months</option>
              <option value="365">Last Year</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Stock</label>
            <select
              value={selectedStock}
              onChange={(e) => setSelectedStock(e.target.value)}
              className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
            >
              <option value="all">All Stocks</option>
              {portfolio.map((stock) => (
                <option key={stock.symbol} value={stock.symbol}>
                  {stock.symbol}
                </option>
              ))}
            </select>
          </div>
        </div>

        {history.length === 0 ? (
          <div className="text-center py-12">
            <div className="text-6xl mb-4">📈</div>
            <h2 className="text-2xl font-bold text-gray-800 mb-2">No History Available</h2>
            <p className="text-gray-600">Add stocks to your portfolio to see profit/loss history</p>
          </div>
        ) : (
          <>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
              <div className="bg-gradient-to-br from-blue-500 to-blue-600 text-white rounded-lg p-6">
                <p className="text-sm opacity-90 mb-2">Current Value</p>
                <p className="text-3xl font-bold">
                  ${history.length > 0 ? history[history.length - 1].value.toFixed(2) : '0.00'}
                </p>
              </div>
              <div
                className={`rounded-lg p-6 text-white ${
                  totalProfitLoss >= 0
                    ? 'bg-gradient-to-br from-green-500 to-green-600'
                    : 'bg-gradient-to-br from-red-500 to-red-600'
                }`}
              >
                <p className="text-sm opacity-90 mb-2">Total Profit/Loss</p>
                <p className="text-3xl font-bold">
                  {totalProfitLoss >= 0 ? '+' : ''}${totalProfitLoss.toFixed(2)}
                </p>
              </div>
              <div
                className={`rounded-lg p-6 text-white ${
                  totalProfitLossPercent >= 0
                    ? 'bg-gradient-to-br from-green-500 to-green-600'
                    : 'bg-gradient-to-br from-red-500 to-red-600'
                }`}
              >
                <p className="text-sm opacity-90 mb-2">Return %</p>
                <p className="text-3xl font-bold">
                  {totalProfitLossPercent >= 0 ? '+' : ''}
                  {totalProfitLossPercent.toFixed(2)}%
                </p>
              </div>
            </div>

            <div className="mb-6">
              <h2 className="text-xl font-bold text-gray-800 mb-4">Profit/Loss Chart</h2>
              <ResponsiveContainer width="100%" height={400}>
                <AreaChart data={history}>
                  <defs>
                    <linearGradient id="colorProfit" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#10b981" stopOpacity={0.3} />
                      <stop offset="95%" stopColor="#10b981" stopOpacity={0} />
                    </linearGradient>
                    <linearGradient id="colorLoss" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#ef4444" stopOpacity={0.3} />
                      <stop offset="95%" stopColor="#ef4444" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="dateFormatted" />
                  <YAxis />
                  <Tooltip />
                  <Legend />
                  <Area
                    type="monotone"
                    dataKey="value"
                    stroke="#2196F3"
                    strokeWidth={2}
                    fill="url(#colorProfit)"
                    name="Portfolio Value"
                  />
                  <Area
                    type="monotone"
                    dataKey="invested"
                    stroke="#ef4444"
                    strokeWidth={2}
                    fill="url(#colorLoss)"
                    name="Invested Amount"
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>

            <div>
              <h2 className="text-xl font-bold text-gray-800 mb-4">Profit/Loss Timeline</h2>
              <ResponsiveContainer width="100%" height={300}>
                <LineChart data={history}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="dateFormatted" />
                  <YAxis />
                  <Tooltip />
                  <Legend />
                  <Line
                    type="monotone"
                    dataKey="profitLoss"
                    stroke="#10b981"
                    strokeWidth={2}
                    name="Profit/Loss ($)"
                    dot={false}
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>

            <div className="mt-6 overflow-x-auto">
              <h2 className="text-xl font-bold text-gray-800 mb-4">Detailed History</h2>
              <table className="w-full">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="text-left py-3 px-4 font-semibold text-gray-700">Date</th>
                    <th className="text-left py-3 px-4 font-semibold text-gray-700">Portfolio Value</th>
                    <th className="text-left py-3 px-4 font-semibold text-gray-700">Invested</th>
                    <th className="text-left py-3 px-4 font-semibold text-gray-700">Profit/Loss</th>
                    <th className="text-left py-3 px-4 font-semibold text-gray-700">Return %</th>
                  </tr>
                </thead>
                <tbody>
                  {history.map((entry, index) => (
                    <tr key={index} className="border-b border-gray-100 hover:bg-gray-50">
                      <td className="py-3 px-4">{entry.dateFormatted}</td>
                      <td className="py-3 px-4 font-semibold">${entry.value.toFixed(2)}</td>
                      <td className="py-3 px-4">${entry.invested.toFixed(2)}</td>
                      <td
                        className={`py-3 px-4 font-semibold ${
                          entry.profitLoss >= 0 ? 'text-success' : 'text-danger'
                        }`}
                      >
                        {entry.profitLoss >= 0 ? '+' : ''}${entry.profitLoss.toFixed(2)}
                      </td>
                      <td
                        className={`py-3 px-4 font-semibold ${
                          entry.profitLossPercent >= 0 ? 'text-success' : 'text-danger'
                        }`}
                      >
                        {entry.profitLossPercent >= 0 ? '+' : ''}
                        {entry.profitLossPercent.toFixed(2)}%
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default ProfitLossHistory;
