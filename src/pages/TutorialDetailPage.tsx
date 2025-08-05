import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ChevronLeft, ChevronRight, Check, Lock } from 'lucide-react';
import { tutorials } from '../data/tutorials';
import { usePaymentContext } from '../hooks/usePaymentContext';

const TutorialDetailPage: React.FC = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [currentStep, setCurrentStep] = useState(0);
  const [paid, setPaid] = useState(false);
  const { createSession } = usePaymentContext();

  const tutorial = tutorials.find(t => t.id === id);

  if (!tutorial) {
    return (
      <div className="container" style={{ padding: '2rem 0' }}>
        <div className="card" style={{ textAlign: 'center' }}>
          <h2>Tutorial not found</h2>
          <button onClick={() => navigate('/tutorials')} className="btn btn-primary">
            Back to Tutorials
          </button>
        </div>
      </div>
    );
  }

  const handlePayment = async () => {
    try {
      await createSession();
      setPaid(true);
    } catch (error) {
      console.error('Payment failed:', error);
      alert('Payment failed. Please try again.');
    }
  };

  const canAccessContent = !tutorial.premium || paid;

  const nextStep = () => {
    if (currentStep < tutorial.steps.length - 1) {
      setCurrentStep(currentStep + 1);
    }
  };

  const prevStep = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1);
    }
  };

  if (tutorial.premium && !paid) {
    return (
      <div style={{ padding: '2rem 0', minHeight: 'calc(100vh - 80px)' }}>
        <div className="container">
          <div className="card" style={{ textAlign: 'center', maxWidth: '600px', margin: '0 auto' }}>
            <div style={{ 
              background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)', 
              height: '150px', 
              borderRadius: '8px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: 'white',
              fontSize: '3rem',
              marginBottom: '2rem'
            }}>
              <Lock size={48} />
            </div>
            
            <h2 style={{ marginBottom: '1rem' }}>Premium Content</h2>
            <h3 style={{ marginBottom: '1rem', color: '#667eea' }}>{tutorial.title}</h3>
            <p style={{ marginBottom: '2rem', color: '#666', lineHeight: 1.6 }}>
              {tutorial.description}
            </p>
            
            <div style={{ 
              background: '#f8f9fa', 
              padding: '1.5rem', 
              borderRadius: '8px', 
              marginBottom: '2rem',
              textAlign: 'left'
            }}>
              <h4 style={{ marginBottom: '1rem' }}>This tutorial includes:</h4>
              <ul style={{ listStyle: 'none', padding: 0 }}>
                {tutorial.steps.slice(0, 3).map((step, index) => (
                  <li key={index} style={{ 
                    display: 'flex', 
                    alignItems: 'center', 
                    gap: '0.5rem', 
                    marginBottom: '0.5rem' 
                  }}>
                    <Check size={16} style={{ color: '#28a745' }} />
                    {step.title}
                  </li>
                ))}
                {tutorial.steps.length > 3 && (
                  <li style={{ 
                    display: 'flex', 
                    alignItems: 'center', 
                    gap: '0.5rem', 
                    marginBottom: '0.5rem' 
                  }}>
                    <Check size={16} style={{ color: '#28a745' }} />
                    And {tutorial.steps.length - 3} more steps...
                  </li>
                )}
              </ul>
            </div>

            <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center' }}>
              <button onClick={() => navigate('/tutorials')} className="btn btn-secondary">
                Back to Tutorials
              </button>
              <button onClick={handlePayment} className="btn btn-primary">
                Unlock for $2
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div style={{ padding: '2rem 0', minHeight: 'calc(100vh - 80px)' }}>
      <div className="container">
        {/* Tutorial Header */}
        <div className="card" style={{ marginBottom: '2rem' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
            <button 
              onClick={() => navigate('/tutorials')}
              className="btn btn-secondary"
              style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}
            >
              <ChevronLeft size={20} />
              Back to Tutorials
            </button>
            <span style={{ color: '#666' }}>
              Step {currentStep + 1} of {tutorial.steps.length}
            </span>
          </div>
          
          <h1 style={{ marginBottom: '1rem' }}>{tutorial.title}</h1>
          <p style={{ color: '#666', marginBottom: '2rem' }}>{tutorial.description}</p>

          {/* Progress Bar */}
          <div style={{ 
            background: '#f0f0f0', 
            height: '8px', 
            borderRadius: '4px', 
            overflow: 'hidden' 
          }}>
            <div style={{ 
              background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)', 
              height: '100%', 
              width: `${((currentStep + 1) / tutorial.steps.length) * 100}%`,
              transition: 'width 0.3s ease'
            }} />
          </div>
        </div>

        {/* Step Content */}
        {canAccessContent && (
          <>
            <div className="card step-content">
              <h2 style={{ marginBottom: '1rem' }}>{tutorial.steps[currentStep].title}</h2>
              <p style={{ marginBottom: '2rem', lineHeight: 1.6 }}>
                {tutorial.steps[currentStep].description}
              </p>
              
              {/* Interactive Action */}
              {tutorial.steps[currentStep].action && (
                <div style={{ 
                  background: '#f8f9fa', 
                  padding: '1.5rem', 
                  borderRadius: '8px',
                  marginBottom: '2rem'
                }}>
                  <h4 style={{ marginBottom: '1rem' }}>Try it yourself:</h4>
                  <p style={{ marginBottom: '1rem' }}>{tutorial.steps[currentStep].action}</p>
                  
                  {/* Simulate interactive element based on step */}
                  {tutorial.steps[currentStep].title.toLowerCase().includes('wallet') && (
                    <div className="wallet-display">
                      <p><strong>Simulated Wallet:</strong></p>
                      <p>Address: 0x742d35Cc6601D2441a0d2E3C8e1A5c3C5F2bC8D</p>
                      <p>Balance: 1.5 ETH</p>
                    </div>
                  )}
                  
                  {tutorial.steps[currentStep].title.toLowerCase().includes('transaction') && (
                    <div className="transaction-form">
                      <div className="form-group">
                        <label>Recipient Address:</label>
                        <input type="text" placeholder="0x..." readOnly />
                      </div>
                      <div className="form-group">
                        <label>Amount (ETH):</label>
                        <input type="number" placeholder="0.1" readOnly />
                      </div>
                      <button className="btn btn-primary" disabled>
                        Simulate Transaction
                      </button>
                    </div>
                  )}
                </div>
              )}
            </div>

            {/* Step Navigation */}
            <div className="step-nav">
              <button 
                onClick={prevStep}
                disabled={currentStep === 0}
                className="btn btn-secondary"
                style={{ 
                  opacity: currentStep === 0 ? 0.5 : 1,
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.5rem'
                }}
              >
                <ChevronLeft size={20} />
                Previous
              </button>
              
              <div className="step-progress">
                {tutorial.steps.map((_, index) => (
                  <div 
                    key={index}
                    className={`step-indicator ${index <= currentStep ? 'completed' : ''} ${index === currentStep ? 'active' : ''}`}
                  >
                    {index < currentStep ? <Check size={20} /> : index + 1}
                  </div>
                ))}
              </div>
              
              <button 
                onClick={nextStep}
                disabled={currentStep === tutorial.steps.length - 1}
                className="btn btn-primary"
                style={{ 
                  opacity: currentStep === tutorial.steps.length - 1 ? 0.5 : 1,
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.5rem'
                }}
              >
                Next
                <ChevronRight size={20} />
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default TutorialDetailPage;