import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './contexts/AuthContext';
import { StockProvider } from './contexts/StockContext';
import Layout from './components/Layout';
import { ThemeProvider } from './contexts/ThemeContext';
import Login from './pages/Login';
import Signup from './pages/Signup';
import Dashboard from './pages/Dashboard';
import StockDetails from './pages/StockDetails';
import PredictionCalculator from './pages/PredictionCalculator';
import Watchlist from './pages/Watchlist';
import Portfolio from './pages/Portfolio';
import ProfitLossHistory from './pages/ProfitLossHistory';

const PrivateRoute = ({ children }) => {
  const { user } = useAuth();
  return user ? children : <Navigate to="/login" />;
};

function App() {
  return (
    <AuthProvider>
      <StockProvider>
        <ThemeProvider>
          <Router>
            <Routes>
              <Route path="/login" element={<Login />} />
              <Route path="/signup" element={<Signup />} />
              <Route
                path="/"
                element={
                  <PrivateRoute>
                    <Layout />
                  </PrivateRoute>
                }
              >
                <Route index element={<Dashboard />} />
                <Route path="stock/:symbol" element={<StockDetails />} />
                <Route path="calculator" element={<PredictionCalculator />} />
                <Route path="watchlist" element={<Watchlist />} />
                <Route path="portfolio" element={<Portfolio />} />
                <Route path="profit-loss" element={<ProfitLossHistory />} />
              </Route>
            </Routes>
          </Router>
        </ThemeProvider>
      </StockProvider>
    </AuthProvider>
  );
}

export default App;
