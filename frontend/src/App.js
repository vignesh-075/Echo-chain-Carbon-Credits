import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { motion } from 'framer-motion';
import './App.css';

// Components
import Header from './components/Header';
import Dashboard from './components/Dashboard';
import Marketplace from './components/Marketplace';
import CarbonCalculator from './components/CarbonCalculator';
import ImpactMap from './components/ImpactMap';
import Leaderboard from './components/Leaderboard';
import WalletConnect from './components/WalletConnect';
import Footer from './components/Footer';

// Algorand SDK
import algosdk from 'algosdk';

function App() {
  const [walletConnected, setWalletConnected] = useState(false);
  const [userAddress, setUserAddress] = useState('');
  const [userStats, setUserStats] = useState({
    creditsOwned: 0,
    co2Offset: 0,
    ecoScore: 0
  });
  const [globalStats, setGlobalStats] = useState({
    totalCredits: 0,
    totalCO2Offset: 0,
    activeUsers: 0
  });

  // Algorand configuration
  const algodToken = '';
  const algodServer = 'https://testnet-api.algonode.cloud';
  const algodPort = '';
  const algodClient = new algosdk.Algodv2(algodToken, algodServer, algodPort);

  useEffect(() => {
    // Initialize app and check for existing wallet connection
    initializeApp();
  }, []);

  const initializeApp = async () => {
    try {
      // Check for existing wallet connection
      const savedAddress = localStorage.getItem('walletAddress');
      if (savedAddress) {
        setUserAddress(savedAddress);
        setWalletConnected(true);
        await loadUserStats(savedAddress);
      }
      
      // Load global platform statistics
      await loadGlobalStats();
    } catch (error) {
      console.error('Error initializing app:', error);
    }
  };

  const loadUserStats = async (address) => {
    try {
      // In a real implementation, this would call the smart contract
      // For demo purposes, using mock data
      setUserStats({
        creditsOwned: Math.floor(Math.random() * 100),
        co2Offset: Math.floor(Math.random() * 500),
        ecoScore: Math.floor(Math.random() * 1000)
      });
    } catch (error) {
      console.error('Error loading user stats:', error);
    }
  };

  const loadGlobalStats = async () => {
    try {
      // Mock global statistics
      setGlobalStats({
        totalCredits: 15420,
        totalCO2Offset: 78500,
        activeUsers: 2340
      });
    } catch (error) {
      console.error('Error loading global stats:', error);
    }
  };

  const handleWalletConnect = (address) => {
    setUserAddress(address);
    setWalletConnected(true);
    localStorage.setItem('walletAddress', address);
    loadUserStats(address);
  };

  const handleWalletDisconnect = () => {
    setUserAddress('');
    setWalletConnected(false);
    localStorage.removeItem('walletAddress');
    setUserStats({ creditsOwned: 0, co2Offset: 0, ecoScore: 0 });
  };

  return (
    <Router>
      <div className="App">
        <Header 
          walletConnected={walletConnected}
          userAddress={userAddress}
          onDisconnect={handleWalletDisconnect}
        />
        
        <main className="main-content">
          {!walletConnected ? (
            <motion.div 
              className="welcome-screen"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <div className="hero-section">
                <h1 className="hero-title">
                  🌱 EcoChain Carbon Credits
                </h1>
                <p className="hero-subtitle">
                  The world's first gamified carbon credit marketplace on Algorand
                </p>
                <div className="hero-stats">
                  <div className="stat-card">
                    <h3>{globalStats.totalCredits.toLocaleString()}</h3>
                    <p>Carbon Credits Issued</p>
                  </div>
                  <div className="stat-card">
                    <h3>{globalStats.totalCO2Offset.toLocaleString()}</h3>
                    <p>Tons CO₂ Offset</p>
                  </div>
                  <div className="stat-card">
                    <h3>{globalStats.activeUsers.toLocaleString()}</h3>
                    <p>Active Users</p>
                  </div>
                </div>
                <WalletConnect onConnect={handleWalletConnect} />
              </div>
            </motion.div>
          ) : (
            <Routes>
              <Route 
                path="/" 
                element={
                  <Dashboard 
                    userStats={userStats}
                    globalStats={globalStats}
                    userAddress={userAddress}
                  />
                } 
              />
              <Route 
                path="/marketplace" 
                element={
                  <Marketplace 
                    userAddress={userAddress}
                    algodClient={algodClient}
                  />
                } 
              />
              <Route 
                path="/calculator" 
                element={
                  <CarbonCalculator 
                    userAddress={userAddress}
                  />
                } 
              />
              <Route 
                path="/impact" 
                element={
                  <ImpactMap 
                    globalStats={globalStats}
                  />
                } 
              />
              <Route 
                path="/leaderboard" 
                element={
                  <Leaderboard 
                    userStats={userStats}
                  />
                } 
              />
            </Routes>
          )}
        </main>
      </div>
      <Footer />
    </Router>
  );
}

export default App;
