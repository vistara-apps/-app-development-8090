import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import HomePage from './pages/HomePage';
import TutorialsPage from './pages/TutorialsPage';
import SandboxPage from './pages/SandboxPage';
import WalletSetupPage from './pages/WalletSetupPage';
import TutorialDetailPage from './pages/TutorialDetailPage';

function App() {
  return (
    <Router>
      <div className="min-h-screen">
        <Header />
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/tutorials" element={<TutorialsPage />} />
          <Route path="/tutorials/:id" element={<TutorialDetailPage />} />
          <Route path="/sandbox" element={<SandboxPage />} />
          <Route path="/wallet-setup" element={<WalletSetupPage />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;