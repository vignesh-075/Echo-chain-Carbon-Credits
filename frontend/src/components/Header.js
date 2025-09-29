import React, { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { Leaf, User, LogOut, Menu, X } from 'lucide-react';
import ThemeToggle from './ThemeToggle';

const Header = ({ walletConnected, userAddress, onDisconnect }) => {
  const truncateAddress = (address) => {
    if (!address) return '';
    return `${address.slice(0, 6)}...${address.slice(-4)}`;
  };

  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="header">
      <div className="header-content">
        <Link to="/" className="logo">
          <Leaf size={32} />
          EcoChain
        </Link>

        {/* Mobile menu button */}
        {walletConnected && (
          <button
            className="nav-toggle"
            aria-label="Toggle menu"
            onClick={() => setMenuOpen((v) => !v)}
          >
            {menuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        )}

        {walletConnected && (
          <nav className={`nav ${menuOpen ? 'open' : ''}`}>
            <ul className="nav-menu" onClick={closeMenu}>
              <li><NavLink to="/" className={({ isActive }) => isActive ? 'active' : undefined}>Dashboard</NavLink></li>
              <li><NavLink to="/marketplace" className={({ isActive }) => isActive ? 'active' : undefined}>Marketplace</NavLink></li>
              <li><NavLink to="/calculator" className={({ isActive }) => isActive ? 'active' : undefined}>Calculator</NavLink></li>
              <li><NavLink to="/impact" className={({ isActive }) => isActive ? 'active' : undefined}>Impact Map</NavLink></li>
              <li><NavLink to="/leaderboard" className={({ isActive }) => isActive ? 'active' : undefined}>Leaderboard</NavLink></li>
            </ul>
          </nav>
        )}

        <div className="header-actions">
          <ThemeToggle />
          {walletConnected && (
            <div className="wallet-info">
              <div className="wallet-address">
                <User size={16} />
                {truncateAddress(userAddress)}
              </div>
              <button onClick={onDisconnect} className="disconnect-btn">
                <LogOut size={16} />
                Disconnect
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
};

export default Header;
