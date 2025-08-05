import React from 'react';
import { Link } from 'react-router-dom';
import { BookOpen, TestTube, Wallet, TrendingUp, Shield, Users } from 'lucide-react';

const HomePage: React.FC = () => {
  return (
    <div>
      {/* Hero Section */}
      <section className="hero">
        <div className="container">
          <h1>Learn Crypto, Risk-Free</h1>
          <p>Master cryptocurrency fundamentals through interactive tutorials and hands-on practice in our safe sandbox environment.</p>
          <div className="hero-buttons">
            <Link to="/tutorials" className="btn btn-primary">
              Start Learning
            </Link>
            <Link to="/sandbox" className="btn btn-secondary">
              Try Sandbox
            </Link>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="features">
        <div className="container">
          <h2>Everything You Need to Get Started</h2>
          <div className="features-grid">
            <div className="card feature-card">
              <div className="feature-icon">
                <BookOpen size={32} />
              </div>
              <h3>Interactive Tutorials</h3>
              <p>Step-by-step guides that teach you crypto fundamentals through hands-on practice. No boring theory - just practical learning.</p>
            </div>
            
            <div className="card feature-card">
              <div className="feature-icon">
                <Shield size={32} />
              </div>
              <h3>Risk-Free Sandbox</h3>
              <p>Experiment with crypto transactions, wallets, and trading in our simulated environment. Learn without fear of losing real money.</p>
            </div>
            
            <div className="card feature-card">
              <div className="feature-icon">
                <Wallet size={32} />
              </div>
              <h3>Wallet Setup Assistant</h3>
              <p>Get guided help setting up your first crypto wallet securely. We'll walk you through every step to ensure your safety.</p>
            </div>
            
            <div className="card feature-card">
              <div className="feature-icon">
                <TrendingUp size={32} />
              </div>
              <h3>First Transaction Guide</h3>
              <p>Make your first real crypto purchase with confidence. Our step-by-step process removes the guesswork and anxiety.</p>
            </div>
            
            <div className="card feature-card">
              <div className="feature-icon">
                <Users size={32} />
              </div>
              <h3>Community Support</h3>
              <p>Join thousands of learners on their crypto journey. Get help, share experiences, and grow together.</p>
            </div>
            
            <div className="card feature-card">
              <div className="feature-icon">
                <TestTube size={32} />
              </div>
              <h3>Progressive Learning</h3>
              <p>Start with basics and advance at your own pace. Our curriculum adapts to your learning speed and preferences.</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default HomePage;