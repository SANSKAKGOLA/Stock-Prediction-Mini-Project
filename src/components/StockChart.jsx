import React, { useEffect, useRef, useState } from 'react';
import { createChart, ColorType } from 'lightweight-charts';

const StockChart = ({ data, predictedData, timeframe }) => {
  const chartContainerRef = useRef(null);
  const [chartType, setChartType] = useState('candlestick');

  useEffect(() => {
    if (!chartContainerRef.current || !data || data.length === 0) return;

    const isDark = document.documentElement.classList.contains('dark');
    const chart = createChart(chartContainerRef.current, {
      layout: {
        background: { type: ColorType.Solid, color: isDark ? '#0b1020' : 'white' },
        textColor: isDark ? '#e5e7eb' : '#333',
      },
      width: chartContainerRef.current.clientWidth,
      height: 400,
      grid: {
        vertLines: { color: '#f0f0f0' },
        horzLines: { color: '#f0f0f0' },
      },
    });

    if (chartType === 'candlestick') {
      const candlestickSeries = chart.addCandlestickSeries({
        upColor: '#26a69a',
        downColor: '#ef5350',
        borderVisible: false,
        wickUpColor: '#26a69a',
        wickDownColor: '#ef5350',
      });

      const chartData = data.map((item) => ({
        time: item.date,
        open: item.open,
        high: item.high,
        low: item.low,
        close: item.close,
      }));

      candlestickSeries.setData(chartData);

      // Add predicted data if available
      if (predictedData && predictedData.length > 0) {
        const predictedCandles = predictedData.map((item) => ({
          time: item.date,
          open: item.price * 0.99,
          high: item.price * 1.02,
          low: item.price * 0.98,
          close: item.price,
        }));

        candlestickSeries.setData([...chartData, ...predictedCandles]);
      }
    } else {
      const lineSeries = chart.addLineSeries({
        color: '#2196F3',
        lineWidth: 2,
      });

      const chartData = data.map((item) => ({
        time: item.date,
        value: item.close,
      }));

      lineSeries.setData(chartData);

      if (predictedData && predictedData.length > 0) {
        const predictedLine = predictedData.map((item) => ({
          time: item.date,
          value: item.price,
        }));

        lineSeries.setData([...chartData, ...predictedLine]);
      }
    }

    chart.timeScale().fitContent();

    const handleResize = () => {
      if (chartContainerRef.current) {
        chart.applyOptions({ width: chartContainerRef.current.clientWidth });
      }
    };

    window.addEventListener('resize', handleResize);

    return () => {
      window.removeEventListener('resize', handleResize);
      chart.remove();
    };
  }, [data, predictedData, chartType]);

  return (
    <div className="bg-white rounded-xl shadow-md p-6">
      <div className="flex justify-between items-center mb-4">
        <h3 className="text-xl font-bold text-gray-800">
          {timeframe} Chart {predictedData && predictedData.length > 0 && '(With Predictions)'}
        </h3>
        <div className="flex space-x-2">
          <button
            onClick={() => setChartType('candlestick')}
            className={`px-4 py-2 rounded-lg transition ${
              chartType === 'candlestick' ? 'bg-blue-600 text-white' : 'bg-gray-200 text-gray-700'
            }`}
          >
            Candlestick
          </button>
          <button
            onClick={() => setChartType('line')}
            className={`px-4 py-2 rounded-lg transition ${
              chartType === 'line' ? 'bg-blue-600 text-white' : 'bg-gray-200 text-gray-700'
            }`}
          >
            Line
          </button>
        </div>
      </div>
      <div ref={chartContainerRef} className="w-full" style={{ height: '400px' }} />
    </div>
  );
};

export default StockChart;
