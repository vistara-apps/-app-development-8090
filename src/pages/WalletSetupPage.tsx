import React, { useState } from 'react';
import { ChevronRight, CheckCircle, AlertTriangle, Download, Key, Shield } from 'lucide-react';

const WalletSetupPage: React.FC = () => {
  const [currentStep, setCurrentStep] = useState(0);
  const [seedPhrase] = useState([
    'apple', 'brave', 'coffee', 'dance', 'eagle', 'forest',
    'guitar', 'happy', 'island', 'jungle', 'knight', 'lemon'
  ]);
  const [verificationWords, setVerificationWords] = useState<string[]>([]);
  const [setupComplete, setSetupComplete] = useState(false);

  const steps = [
    {
      title: 'Choose Wallet Type',
      content: (
        <div>
          <h3 style={{ marginBottom: '2rem' }}>Select Your Wallet Type</h3>
          <div style={{ display: 'grid', gap: '1rem' }}>
            <div className="card" style={{ cursor: 'pointer', border: '2px solid #667eea' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                <Download size={32} style={{ color: '#667eea' }} />
                <div>
                  <h4>Browser Extension Wallet (Recommended)</h4>
                  <p style={{ margin: 0, color: '#666' }}>Easy to use, works with most web apps</p>
                </div>
              </div>
            </div>
            <div className="card" style={{ cursor: 'pointer', opacity: 0.7 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                <Key size={32} style={{ color: '#666' }} />
                <div>
                  <h4>Hardware Wallet</h4>
                  <p style={{ margin: 0, color: '#666' }}>Maximum security, requires physical device</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      )
    },
    {
      title: 'Download & Install',
      content: (
        <div>
          <h3 style={{ marginBottom: '2rem' }}>Download MetaMask</h3>
          <div style={{ textAlign: 'center' }}>
            <div style={{ 
              background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
              width: '120px',
              height: '120px',
              borderRadius: '20px',
              margin: '0 auto 2rem',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: 'white',
              fontSize: '3rem'
            }}>
              🦊
            </div>
            <p style={{ marginBottom: '2rem', lineHeight: 1.6 }}>
              MetaMask is a popular browser extension wallet that's perfect for beginners.
              It's free, secure, and works with thousands of crypto applications.
            </p>
            <a 
              href="https://metamask.io/download/" 
              target="_blank" 
              rel="noopener noreferrer"
              className="btn btn-primary"
              style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem' }}
            >
              <Download size={20} />
              Download MetaMask
            </a>
          </div>
        </div>
      )
    },
    {
      title: 'Create New Wallet',
      content: (
        <div>
          <h3 style={{ marginBottom: '2rem' }}>Create Your New Wallet</h3>
          <div style={{ marginBottom: '2rem' }}>
            <div style={{ 
              background: '#fff3cd', 
              border: '1px solid #ffeaa7', 
              borderRadius: '8px', 
              padding: '1rem',
              marginBottom: '2rem'
            }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.5rem' }}>
                <AlertTriangle size={20} style={{ color: '#f39c12' }} />
                <strong>Important Security Step</strong>
              </div>
              <p style={{ margin: 0, color: '#856404' }}>
                You'll be given a 12-word recovery phrase. This is like a master key to your wallet.
                Write it down and keep it safe offline.
              </p>
            </div>
            
            <ol style={{ paddingLeft: '1.5rem', lineHeight: 1.8 }}>
              <li>Click "Create a new wallet" in MetaMask</li>
              <li>Create a strong password</li>
              <li>Watch the security video (recommended)</li>
              <li>Write down your 12-word recovery phrase</li>
              <li>Verify your recovery phrase</li>
            </ol>
          </div>
        </div>
      )
    },
    {
      title: 'Secure Your Recovery Phrase',
      content: (
        <div>
          <h3 style={{ marginBottom: '2rem' }}>Your Recovery Phrase</h3>
          <div style={{ 
            background: '#f8f9fa', 
            border: '2px dashed #667eea', 
            borderRadius: '8px', 
            padding: '2rem',
            marginBottom: '2rem'
          }}>
            <div style={{ 
              display: 'grid', 
              gridTemplateColumns: 'repeat(3, 1fr)', 
              gap: '1rem',
              marginBottom: '1rem'
            }}>
              {seedPhrase.map((word, index) => (
                <div key={index} style={{ 
                  background: 'white', 
                  padding: '0.75rem', 
                  borderRadius: '8px',
                  textAlign: 'center',
                  border: '1px solid #ddd'
                }}>
                  <span style={{ fontSize: '0.8rem', color: '#666' }}>{index + 1}.</span> {word}
                </div>
              ))}
            </div>
            <p style={{ textAlign: 'center', margin: 0, fontSize: '0.9rem', color: '#666' }}>
              ⚠️ This is a sample phrase for demonstration only
            </p>
          </div>
          
          <div style={{ 
            background: '#d4edda', 
            border: '1px solid #c3e6cb', 
            borderRadius: '8px', 
            padding: '1rem'
          }}>
            <h4 style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1rem' }}>
              <Shield size={20} style={{ color: '#28a745' }} />
              Security Best Practices
            </h4>
            <ul style={{ paddingLeft: '1.5rem', lineHeight: 1.6, margin: 0 }}>
              <li>Write it down on paper, don't store it digitally</li>
              <li>Keep multiple copies in secure locations</li>
              <li>Never share it with anyone</li>
              <li>Don't take photos or screenshots</li>
            </ul>
          </div>
        </div>
      )
    },
    {
      title: 'Verify Setup',
      content: (
        <div>
          <h3 style={{ marginBottom: '2rem' }}>Verify Your Recovery Phrase</h3>
          <p style={{ marginBottom: '2rem' }}>
            To ensure you've correctly saved your recovery phrase, please select the words in the correct order:
          </p>
          
          <div style={{ marginBottom: '2rem' }}>
            <p><strong>Select word #3, #7, and #11:</strong></p>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', marginBottom: '1rem' }}>
              {['coffee', 'guitar', 'lemon', 'brave', 'forest', 'knight'].map((word) => (
                <button
                  key={word}
                  onClick={() => {
                    if (!verificationWords.includes(word)) {
                      setVerificationWords([...verificationWords, word]);
                    }
                  }}
                  className="btn btn-secondary"
                  style={{ 
                    padding: '0.5rem 1rem',
                    opacity: verificationWords.includes(word) ? 0.5 : 1
                  }}
                  disabled={verificationWords.includes(word)}
                >
                  {word}
                </button>
              ))}
            </div>
            
            <div style={{ marginBottom: '1rem' }}>
              <strong>Selected words:</strong> {verificationWords.join(', ')}
            </div>
            
            {verificationWords.length === 3 && (
              <div style={{ 
                background: '#d4edda', 
                border: '1px solid #c3e6cb', 
                borderRadius: '8px', 
                padding: '1rem'
              }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                  <CheckCircle size={20} style={{ color: '#28a745' }} />
                  <span>Verification successful!</span>
                </div>
              </div>
            )}
          </div>
        </div>
      )
    },
    {
      title: 'Setup Complete',
      content: (
        <div style={{ textAlign: 'center' }}>
          <div style={{ 
            background: 'linear-gradient(135deg, #28a745 0%, #20c997 100%)',
            width: '120px',
            height: '120px',
            borderRadius: '50%',
            margin: '0 auto 2rem',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: 'white'
          }}>
            <CheckCircle size={60} />
          </div>
          
          <h3 style={{ marginBottom: '1rem' }}>Congratulations!</h3>
          <p style={{ marginBottom: '2rem', lineHeight: 1.6 }}>
            Your wallet is now set up and ready to use. You can now:
          </p>
          
          <div style={{ 
            display: 'grid', 
            gap: '1rem', 
            textAlign: 'left', 
            maxWidth: '400px', 
            margin: '0 auto 2rem' 
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <CheckCircle size={20} style={{ color: '#28a745' }} />
              <span>Receive cryptocurrency</span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <CheckCircle size={20} style={{ color: '#28a745' }} />
              <span>Send transactions</span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <CheckCircle size={20} style={{ color: '#28a745' }} />
              <span>Connect to DApps</span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <CheckCircle size={20} style={{ color: '#28a745' }} />
              <span>Practice in our sandbox</span>
            </div>
          </div>
        </div>
      )
    }
  ];

  const nextStep = () => {
    if (currentStep < steps.length - 1) {
      setCurrentStep(currentStep + 1);
    } else {
      setSetupComplete(true);
    }
  };

  const canProceed = () => {
    if (currentStep === 4) {
      return verificationWords.length === 3;
    }
    return true;
  };

  return (
    <div style={{ padding: '2rem 0', minHeight: 'calc(100vh - 80px)' }}>
      <div className="container">
        <div style={{ textAlign: 'center', marginBottom: '3rem', color: 'white' }}>
          <h1 style={{ fontSize: '2.5rem', marginBottom: '1rem' }}>Wallet Setup Assistant</h1>
          <p style={{ fontSize: '1.2rem', opacity: 0.9 }}>
            We'll guide you through setting up your first crypto wallet safely and securely
          </p>
        </div>

        {/* Progress Indicator */}
        <div style={{ 
          display: 'flex', 
          justifyContent: 'center', 
          alignItems: 'center', 
          gap: '1rem', 
          marginBottom: '3rem' 
        }}>
          {steps.map((_, index) => (
            <React.Fragment key={index}>
              <div style={{
                width: '40px',
                height: '40px',
                borderRadius: '50%',
                background: index <= currentStep ? '#28a745' : 'rgba(255, 255, 255, 0.3)',
                color: 'white',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontWeight: 'bold'
              }}>
                {index < currentStep ? <CheckCircle size={20} /> : index + 1}
              </div>
              {index < steps.length - 1 && (
                <div style={{
                  width: '60px',
                  height: '2px',
                  background: index < currentStep ? '#28a745' : 'rgba(255, 255, 255, 0.3)'
                }} />
              )}
            </React.Fragment>
          ))}
        </div>

        {/* Step Content */}
        <div className="card" style={{ maxWidth: '800px', margin: '0 auto' }}>
          <div style={{ marginBottom: '2rem' }}>
            <h2 style={{ marginBottom: '0.5rem' }}>Step {currentStep + 1}: {steps[currentStep].title}</h2>
          </div>
          
          {steps[currentStep].content}
          
          <div style={{ 
            display: 'flex', 
            justifyContent: 'space-between', 
            marginTop: '3rem',
            paddingTop: '2rem',
            borderTop: '1px solid #eee'
          }}>
            <button 
              onClick={() => setCurrentStep(Math.max(0, currentStep - 1))}
              disabled={currentStep === 0}
              className="btn btn-secondary"
              style={{ opacity: currentStep === 0 ? 0.5 : 1 }}
            >
              Previous
            </button>
            
            <button 
              onClick={nextStep}
              disabled={!canProceed()}
              className="btn btn-primary"
              style={{ 
                opacity: !canProceed() ? 0.5 : 1,
                display: 'flex',
                alignItems: 'center',
                gap: '0.5rem'
              }}
            >
              {currentStep === steps.length - 1 ? 'Complete Setup' : 'Next Step'}
              <ChevronRight size={20} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default WalletSetupPage;