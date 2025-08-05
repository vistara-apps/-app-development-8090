import React from 'react';
import { Link } from 'react-router-dom';
import { ConnectButton } from '@rainbow-me/rainbowkit';
import { BookOpen, Zap } from 'lucide-react';

const Header: React.FC = () => {
  return (
    <header className="header">
      <div className="container">
        <div className="header-content">
          <Link to="/" className="logo">
            <Zap size={32} />
            CryptoGuide
          </Link>
          <nav className="nav">
            <Link to="/tutorials" className="nav-link">
              Tutorials
            </Link>
            <Link to="/sandbox" className="nav-link">
              Sandbox
            </Link>
            <Link to="/wallet-setup" className="nav-link">
              Wallet Setup
            </Link>
            <ConnectButton />
          </nav>
        </div>
      </div>
    </header>
  );
};

export default Header;