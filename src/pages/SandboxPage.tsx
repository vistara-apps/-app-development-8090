import React, { useState } from 'react';
import { Wallet, Send, ArrowUpDown, Settings } from 'lucide-react';

const SandboxPage: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'wallet' | 'send' | 'swap' | 'settings'>('wallet');
  const [balance] = useState('2.5');
  const [transactions] = useState([
    { id: 1, type: 'Received', amount: '+0.5 ETH', from: '0x123...456', timestamp: '2 hours ago' },
    { id: 2, type: 'Sent', amount: '-0.1 ETH', to: '0x789...012', timestamp: '1 day ago' },
    { id: 3, type: 'Received', amount: '+2.1 ETH', from: '0x345...678', timestamp: '3 days ago' },
  ]);

  const [sendForm, setSendForm] = useState({
    recipient: '',
    amount: '',
    currency: 'ETH'
  });

  const handleSendTransaction = (e: React.FormEvent) => {
    e.preventDefault();
    alert('Transaction simulated! In a real environment, this would be sent to the blockchain.');
    setSendForm({ recipient: '', amount: '', currency: 'ETH' });
  };

  return (
    <div style={{ padding: '2rem 0', minHeight: 'calc(100vh - 80px)' }}>
      <div className="container">
        <div style={{ textAlign: 'center', marginBottom: '3rem', color: 'white' }}>
          <h1 style={{ fontSize: '2.5rem', marginBottom: '1rem' }}>Crypto Sandbox</h1>
          <p style={{ fontSize: '1.2rem', opacity: 0.9 }}>
            Practice crypto operations in a safe, simulated environment
          </p>
        </div>

        <div className="sandbox">
          <div className="sandbox-header">
            <h3>Simulated Wallet Environment</h3>
            <div style={{ display: 'flex', gap: '1rem' }}>
              <button 
                onClick={() => setActiveTab('wallet')}
                className={`btn ${activeTab === 'wallet' ? 'btn-primary' : 'btn-secondary'}`}
                style={{ padding: '0.5rem 1rem', fontSize: '0.9rem' }}
              >
                <Wallet size={16} style={{ marginRight: '0.5rem' }} />
                Wallet
              </button>
              <button 
                onClick={() => setActiveTab('send')}
                className={`btn ${activeTab === 'send' ? 'btn-primary' : 'btn-secondary'}`}
                style={{ padding: '0.5rem 1rem', fontSize: '0.9rem' }}
              >
                <Send size={16} style={{ marginRight: '0.5rem' }} />
                Send
              </button>
              <button 
                onClick={() => setActiveTab('swap')}
                className={`btn ${activeTab === 'swap' ? 'btn-primary' : 'btn-secondary'}`}
                style={{ padding: '0.5rem 1rem', fontSize: '0.9rem' }}
              >
                <ArrowUpDown size={16} style={{ marginRight: '0.5rem' }} />
                Swap
              </button>
            </div>
          </div>

          <div className="sandbox-content">
            {activeTab === 'wallet' && (
              <div>
                <div className="wallet-display" style={{ marginBottom: '2rem' }}>
                  <h4 style={{ color: '#ffffff', marginBottom: '1rem' }}>Wallet Overview</h4>
                  <p><strong>Address:</strong> 0x742d35Cc6601D2441a0d2E3C8e1A5c3C5F2bC8D</p>
                  <p><strong>Network:</strong> Ethereum Mainnet (Simulated)</p>
                  <p><strong>Balance:</strong> {balance} ETH (~$4,200 USD)</p>
                  <p><strong>Status:</strong> ✅ Connected & Secure</p>
                </div>

                <h4 style={{ color: '#ffffff', marginBottom: '1rem' }}>Recent Transactions</h4>
                <div style={{ background: 'rgba(255, 255, 255, 0.05)', borderRadius: '8px', padding: '1rem' }}>
                  {transactions.map(tx => (
                    <div 
                      key={tx.id}
                      style={{ 
                        display: 'flex', 
                        justifyContent: 'space-between', 
                        alignItems: 'center',
                        padding: '0.75rem 0',
                        borderBottom: '1px solid rgba(255, 255, 255, 0.1)'
                      }}
                    >
                      <div>
                        <div style={{ fontWeight: 'bold' }}>{tx.type}</div>
                        <div style={{ fontSize: '0.8rem', opacity: 0.7 }}>
                          {tx.type === 'Received' ? `From: ${tx.from}` : `To: ${tx.to}`}
                        </div>
                      </div>
                      <div style={{ textAlign: 'right' }}>
                        <div style={{ 
                          color: tx.type === 'Received' ? '#4ade80' : '#f87171',
                          fontWeight: 'bold'
                        }}>
                          {tx.amount}
                        </div>
                        <div style={{ fontSize: '0.8rem', opacity: 0.7 }}>{tx.timestamp}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {activeTab === 'send' && (
              <div>
                <h4 style={{ color: '#ffffff', marginBottom: '1rem' }}>Send Cryptocurrency</h4>
                <p style={{ marginBottom: '2rem', opacity: 0.8 }}>
                  Practice sending crypto in our simulated environment. No real transactions will be made.
                </p>
                
                <form onSubmit={handleSendTransaction} className="transaction-form">
                  <div className="form-group">
                    <label style={{ color: '#ffffff' }}>Recipient Address:</label>
                    <input 
                      type="text" 
                      placeholder="0x742d35Cc6601D2441a0d2E3C8e1A5c3C5F2bC8D"
                      value={sendForm.recipient}
                      onChange={(e) => setSendForm({...sendForm, recipient: e.target.value})}
                      style={{ background: '#1a1a1a', color: '#ffffff', border: '1px solid #333' }}
                    />
                  </div>
                  
                  <div className="form-group">
                    <label style={{ color: '#ffffff' }}>Amount:</label>
                    <div style={{ display: 'flex', gap: '0.5rem' }}>
                      <input 
                        type="number" 
                        placeholder="0.1"
                        step="0.001"
                        value={sendForm.amount}
                        onChange={(e) => setSendForm({...sendForm, amount: e.target.value})}
                        style={{ 
                          flex: 1, 
                          background: '#1a1a1a', 
                          color: '#ffffff', 
                          border: '1px solid #333'
                        }}
                      />
                      <select 
                        value={sendForm.currency}
                        onChange={(e) => setSendForm({...sendForm, currency: e.target.value})}
                        style={{ 
                          background: '#1a1a1a', 
                          color: '#ffffff', 
                          border: '1px solid #333'
                        }}
                      >
                        <option value="ETH">ETH</option>
                        <option value="BTC">BTC</option>
                        <option value="USDC">USDC</option>
                      </select>
                    </div>
                  </div>

                  <div className="form-group">
                    <label style={{ color: '#ffffff' }}>Gas Fee:</label>
                    <div style={{ 
                      padding: '0.75rem', 
                      background: '#1a1a1a', 
                      border: '1px solid #333',
                      borderRadius: '8px',
                      color: '#ffffff'
                    }}>
                      ~0.002 ETH ($3.36) - Standard
                    </div>
                  </div>

                  <button type="submit" className="btn btn-primary" style={{ width: '100%' }}>
                    Simulate Send Transaction
                  </button>
                </form>
              </div>
            )}

            {activeTab === 'swap' && (
              <div>
                <h4 style={{ color: '#ffffff', marginBottom: '1rem' }}>Swap Tokens</h4>
                <p style={{ marginBottom: '2rem', opacity: 0.8 }}>
                  Practice token swaps in our simulated DEX environment.
                </p>
                
                <div className="transaction-form">
                  <div className="form-group">
                    <label style={{ color: '#ffffff' }}>From:</label>
                    <div style={{ display: 'flex', gap: '0.5rem' }}>
                      <input 
                        type="number" 
                        placeholder="1.0"
                        style={{ 
                          flex: 1, 
                          background: '#1a1a1a', 
                          color: '#ffffff', 
                          border: '1px solid #333'
                        }}
                      />
                      <select style={{ 
                        background: '#1a1a1a', 
                        color: '#ffffff', 
                        border: '1px solid #333'
                      }}>
                        <option value="ETH">ETH</option>
                        <option value="BTC">BTC</option>
                        <option value="USDC">USDC</option>
                      </select>
                    </div>
                  </div>
                  
                  <div style={{ textAlign: 'center', margin: '1rem 0' }}>
                    <ArrowUpDown size={24} style={{ color: '#667eea' }} />
                  </div>
                  
                  <div className="form-group">
                    <label style={{ color: '#ffffff' }}>To (estimated):</label>
                    <div style={{ display: 'flex', gap: '0.5rem' }}>
                      <input 
                        type="number" 
                        placeholder="1680.50"
                        readOnly
                        style={{ 
                          flex: 1, 
                          background: '#1a1a1a', 
                          color: '#ffffff', 
                          border: '1px solid #333'
                        }}
                      />
                      <select style={{ 
                        background: '#1a1a1a', 
                        color: '#ffffff', 
                        border: '1px solid #333'
                      }}>
                        <option value="USDC">USDC</option>
                        <option value="ETH">ETH</option>
                        <option value="BTC">BTC</option>
                      </select>
                    </div>
                  </div>

                  <div style={{ 
                    background: 'rgba(255, 255, 255, 0.05)', 
                    padding: '1rem', 
                    borderRadius: '8px',
                    marginBottom: '1rem'
                  }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
                      <span>Exchange Rate:</span>
                      <span>1 ETH = 1,680.50 USDC</span>
                    </div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
                      <span>Network Fee:</span>
                      <span>~$12.50</span>
                    </div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
                      <span>Slippage:</span>
                      <span>0.5%</span>
                    </div>
                  </div>

                  <button className="btn btn-primary" style={{ width: '100%' }}>
                    Simulate Swap
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default SandboxPage;