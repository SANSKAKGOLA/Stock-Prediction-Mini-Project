import React, { useState, useEffect } from 'react';
import { useStock } from '../contexts/StockContext';
import StockChart from '../components/StockChart';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';

const PredictionCalculator = () => {
  const { getStockData, getHistoricalData, predictStockPrice } = useStock();
  const [symbol, setSymbol] = useState('AAPL');
  const [stock, setStock] = useState(null);
  const [historicalData, setHistoricalData] = useState([]);
  const [predictions, setPredictions] = useState([]);
  const [timeframe, setTimeframe] = useState('7');
  const [timelines, setTimelines] = useState({});
  const [loading, setLoading] = useState(false);

  const handlePredict = async () => {
    setLoading(true);
    const stockData = await getStockData(symbol);
    setStock(stockData);

    const historical = await getHistoricalData(symbol);
    setHistoricalData(historical);

    // Generate predictions for multiple timelines
    const timelinesData = {};
    const timeframes = ['7', '14', '30', '90'];
    
    for (const tf of timeframes) {
      const pred = await predictStockPrice(symbol, parseInt(tf));
      timelinesData[tf] = pred;
    }
    
    setTimelines(timelinesData);
    setPredictions(timelinesData[timeframe] || []);
    setLoading(false);
  };

  useEffect(() => {
    if (timelines[timeframe]) {
      setPredictions(timelines[timeframe]);
    }
  }, [timeframe, timelines]);

  const chartData = [
    ...historicalData.slice(-10).map((item) => ({
      date: item.date,
      actual: item.close,
      predicted: null,
    })),
    ...predictions.map((item) => ({
      date: item.date,
      actual: null,
      predicted: item.price,
      confidence: item.confidence,
    })),
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-gray-800 mb-2">Stock Prediction Calculator</h1>
        <p className="text-gray-600">Calculate and visualize stock price predictions</p>
      </div>

      <div className="bg-white rounded-xl shadow-md p-6">
        <div className="flex flex-wrap gap-4 items-end mb-6">
          <div className="flex-1 min-w-[200px]">
            <label className="block text-sm font-medium text-gray-700 mb-2">Stock Symbol</label>
            <input
              type="text"
              value={symbol}
              onChange={(e) => setSymbol(e.target.value.toUpperCase())}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              placeholder="e.g., AAPL, GOOGL, MSFT"
            />
          </div>

          <div className="flex-1 min-w-[200px]">
            <label className="block text-sm font-medium text-gray-700 mb-2">Prediction Timeline</label>
            <select
              value={timeframe}
              onChange={(e) => setTimeframe(e.target.value)}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            >
              <option value="7">7 Days</option>
              <option value="14">14 Days</option>
              <option value="30">30 Days</option>
              <option value="90">90 Days</option>
            </select>
          </div>

          <button
            onClick={handlePredict}
            disabled={loading}
            className="px-8 py-3 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-lg font-semibold hover:from-blue-700 hover:to-purple-700 transition disabled:opacity-50"
          >
            {loading ? 'Calculating...' : 'Calculate Prediction'}
          </button>
        </div>
      </div>

      {stock && (
        <div className="bg-white rounded-xl shadow-md p-6">
          <h2 className="text-2xl font-bold text-gray-800 mb-4">Current Stock Information</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            <div>
              <p className="text-gray-600 text-sm mb-1">Symbol</p>
              <p className="text-xl font-semibold text-gray-800">{symbol}</p>
            </div>
            <div>
              <p className="text-gray-600 text-sm mb-1">Current Price</p>
              <p className="text-xl font-semibold text-gray-800">${stock.price?.toFixed(2)}</p>
            </div>
            <div>
              <p className="text-gray-600 text-sm mb-1">Change</p>
              <p
                className={`text-xl font-semibold ${
                  stock.change >= 0 ? 'text-success' : 'text-danger'
                }`}
              >
                {stock.change >= 0 ? '+' : ''}{stock.change?.toFixed(2)}%
              </p>
            </div>
            <div>
              <p className="text-gray-600 text-sm mb-1">Market Cap</p>
              <p className="text-xl font-semibold text-gray-800">
                ${(stock.marketCap / 1e9).toFixed(2)}B
              </p>
            </div>
          </div>
        </div>
      )}

      {predictions.length > 0 && (
        <>
          <div className="bg-white rounded-xl shadow-md p-6">
            <h2 className="text-2xl font-bold text-gray-800 mb-4">Price Prediction Chart</h2>
            <ResponsiveContainer width="100%" height={400}>
              <LineChart data={chartData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="date" />
                <YAxis />
                <Tooltip />
                <Legend />
                <Line
                  type="monotone"
                  dataKey="actual"
                  stroke="#2196F3"
                  strokeWidth={2}
                  name="Actual Price"
                  dot={{ r: 4 }}
                />
                <Line
                  type="monotone"
                  dataKey="predicted"
                  stroke="#10b981"
                  strokeWidth={2}
                  strokeDasharray="5 5"
                  name="Predicted Price"
                  dot={{ r: 4 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>

          <div className="bg-white rounded-xl shadow-md p-6">
            <h2 className="text-2xl font-bold text-gray-800 mb-4">
              Predicted Prices ({timeframe} Days)
            </h2>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-gray-200">
                    <th className="text-left py-3 px-4 font-semibold text-gray-700">Date</th>
                    <th className="text-left py-3 px-4 font-semibold text-gray-700">
                      Predicted Price
                    </th>
                    <th className="text-left py-3 px-4 font-semibold text-gray-700">
                      Change from Current
                    </th>
                    <th className="text-left py-3 px-4 font-semibold text-gray-700">
                      Confidence
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {predictions.map((pred, index) => {
                    const change = ((pred.price - stock.price) / stock.price) * 100;
                    return (
                      <tr key={index} className="border-b border-gray-100 hover:bg-gray-50">
                        <td className="py-3 px-4">{pred.date}</td>
                        <td className="py-3 px-4 font-semibold">${pred.price.toFixed(2)}</td>
                        <td
                          className={`py-3 px-4 font-semibold ${
                            change >= 0 ? 'text-success' : 'text-danger'
                          }`}
                        >
                          {change >= 0 ? '+' : ''}
                          {change.toFixed(2)}%
                        </td>
                        <td className="py-3 px-4">
                          <div className="flex items-center">
                            <div className="w-32 bg-gray-200 rounded-full h-2 mr-2">
                              <div
                                className="bg-green-500 h-2 rounded-full"
                                style={{ width: `${pred.confidence}%` }}
                              ></div>
                            </div>
                            <span className="text-sm text-gray-600">{pred.confidence.toFixed(0)}%</span>
                          </div>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {Object.keys(timelines).map((tf) => (
              <div key={tf} className="bg-white rounded-xl shadow-md p-6">
                <h3 className="text-xl font-bold text-gray-800 mb-4">{tf} Days Prediction</h3>
                {timelines[tf].length > 0 && (
                  <div>
                    <p className="text-gray-600 mb-2">Final Predicted Price:</p>
                    <p className="text-3xl font-bold text-blue-600">
                      ${timelines[tf][timelines[tf].length - 1].price.toFixed(2)}
                    </p>
                    <p className="text-gray-600 mt-2">
                      Confidence:{' '}
                      <span className="font-semibold">
                        {timelines[tf][timelines[tf].length - 1].confidence.toFixed(0)}%
                      </span>
                    </p>
                  </div>
                )}
              </div>
            ))}
          </div>
        </>
      )}
    </div>
  );
};

export default PredictionCalculator;
