# Stock Prediction Web App

A comprehensive stock price prediction application with advanced features for stock analysis, portfolio management, and profit/loss tracking.

## Features

### 📊 Core Features
- **Stock Price Prediction**: Multi-timeline predictions (7, 14, 30, 90 days)
- **Prediction Calculator**: Interactive calculator for stock price predictions
- **Stock Details**: Comprehensive stock information with fundamentals
- **Stock Charts**: 
  - Live candlestick patterns
  - Predicted price charts
  - Multiple chart types (Candlestick, Line)
  - Multiple timeframes (1d, 1w, 1m, 3m, 1y)

### 🔐 Authentication
- User Signup
- User Login
- Session Management

### 💼 Portfolio Management
- **Watchlist**: Track favorite stocks
- **Portfolio**: Manage your stock investments
- **Profit/Loss History**: 
  - Timeline-based profit/loss tracking
  - Historical performance charts
  - Detailed transaction history

### 📈 Advanced Features
- Real-time stock price updates
- Multiple chart patterns visualization
- Confidence scoring for predictions
- Portfolio distribution charts
- Stock fundamentals display

## Installation

1. **Install dependencies**:
   ```bash
   npm install
   ```

2. **Start development server**:
   ```bash
   npm run dev
   ```

3. **Open browser**:
   Navigate to `http://localhost:3000`

## Usage

### Getting Started
1. **Sign Up**: Create a new account or login with existing credentials
2. **Dashboard**: Browse popular stocks and add them to your watchlist
3. **Stock Details**: Click on any stock to view detailed information and charts
4. **Prediction Calculator**: Enter a stock symbol and select timeline to get predictions
5. **Portfolio**: Add stocks you own to track your investments
6. **Watchlist**: Add stocks to monitor without owning them

### Stock Prediction
- Go to **Prediction Calculator**
- Enter stock symbol (e.g., AAPL, GOOGL, MSFT)
- Select prediction timeline (7, 14, 30, or 90 days)
- View predicted prices with confidence scores
- Compare predictions across multiple timelines

### Portfolio Management
- **Add Stocks**: Click "Add Stock" in Portfolio section
- Enter symbol, shares, and purchase price
- Track profit/loss in real-time
- View portfolio distribution charts

### Profit/Loss History
- View profit/loss over different timeframes (7 days to 1 year)
- Filter by individual stocks or view all
- Detailed timeline charts and history table

## Technology Stack

- **React 18**: UI framework
- **React Router**: Navigation and routing
- **Tailwind CSS**: Styling
- **Recharts**: Chart visualization
- **Lightweight Charts**: Advanced candlestick charts
- **Vite**: Build tool and dev server
- **Axios**: API requests (for future integration)

## Project Structure

```
src/
├── components/          # Reusable UI components
│   ├── Layout.jsx
│   ├── Header.jsx
│   ├── Sidebar.jsx
│   ├── StockCard.jsx
│   └── StockChart.jsx
├── contexts/           # React contexts
│   ├── AuthContext.jsx
│   └── StockContext.jsx
├── pages/              # Page components
│   ├── Login.jsx
│   ├── Signup.jsx
│   ├── Dashboard.jsx
│   ├── StockDetails.jsx
│   ├── PredictionCalculator.jsx
│   ├── Watchlist.jsx
│   ├── Portfolio.jsx
│   └── ProfitLossHistory.jsx
├── App.jsx             # Main app component
├── main.jsx            # Entry point
└── index.css           # Global styles
```

## Features in Detail

### Stock Prediction
- Uses historical data analysis
- Multiple prediction algorithms
- Confidence scoring (85-95%)
- Visual comparison with actual prices

### Charts
- **Candlestick Charts**: Full OHLC data visualization
- **Line Charts**: Simple price trends
- **Area Charts**: Portfolio value over time
- **Toggle Predictions**: Show/hide predicted prices
- **Multiple Timeframes**: 1 day to 1 year views

### Portfolio Tracking
- Real-time profit/loss calculation
- Average price tracking
- Portfolio value distribution
- Individual stock performance

## API Integration

Currently uses mock data for demonstration. To integrate with a real stock API:

1. Get API key from providers like:
   - Alpha Vantage
   - Yahoo Finance API
   - Polygon.io
   - IEX Cloud

2. Update `StockContext.jsx`:
   - Replace mock functions with actual API calls
   - Add API key configuration
   - Implement proper error handling

## Future Enhancements

- Real-time stock data integration
- Advanced ML prediction models
- News and sentiment analysis
- Price alerts
- Export portfolio reports
- Mobile app version
- Social features (share predictions)

## License

This project is open source and available under the MIT License.

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

---

**Built with ❤️ using React and modern web technologies**
