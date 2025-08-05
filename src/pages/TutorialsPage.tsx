import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Clock, Star, Lock } from 'lucide-react';
import { tutorials } from '../data/tutorials';

const TutorialsPage: React.FC = () => {
  const [filter, setFilter] = useState<'all' | 'free' | 'premium'>('all');

  const filteredTutorials = tutorials.filter(tutorial => {
    if (filter === 'free') return !tutorial.premium;
    if (filter === 'premium') return tutorial.premium;
    return true;
  });

  return (
    <div style={{ padding: '2rem 0', minHeight: 'calc(100vh - 80px)' }}>
      <div className="container">
        <div style={{ textAlign: 'center', marginBottom: '3rem', color: 'white' }}>
          <h1 style={{ fontSize: '2.5rem', marginBottom: '1rem' }}>Interactive Crypto Tutorials</h1>
          <p style={{ fontSize: '1.2rem', opacity: 0.9 }}>
            Learn cryptocurrency fundamentals through hands-on, interactive lessons
          </p>
        </div>

        {/* Filter Buttons */}
        <div style={{ display: 'flex', justifyContent: 'center', gap: '1rem', marginBottom: '2rem' }}>
          <button 
            className={`btn ${filter === 'all' ? 'btn-primary' : 'btn-secondary'}`}
            onClick={() => setFilter('all')}
          >
            All Tutorials
          </button>
          <button 
            className={`btn ${filter === 'free' ? 'btn-primary' : 'btn-secondary'}`}
            onClick={() => setFilter('free')}
          >
            Free Content
          </button>
          <button 
            className={`btn ${filter === 'premium' ? 'btn-primary' : 'btn-secondary'}`}
            onClick={() => setFilter('premium')}
          >
            Premium Content
          </button>
        </div>

        {/* Tutorials Grid */}
        <div className="tutorials-grid">
          {filteredTutorials.map((tutorial) => (
            <div key={tutorial.id} className="card tutorial-card">
              {tutorial.premium && (
                <div className="premium-badge">
                  <Lock size={12} style={{ marginRight: '0.25rem' }} />
                  Premium
                </div>
              )}
              
              <div style={{ marginBottom: '1rem' }}>
                <div style={{ 
                  background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)', 
                  height: '120px', 
                  borderRadius: '8px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: 'white',
                  fontSize: '2rem'
                }}>
                  {tutorial.icon}
                </div>
              </div>

              <h3 style={{ marginBottom: '0.5rem', fontSize: '1.25rem' }}>{tutorial.title}</h3>
              <p style={{ marginBottom: '1rem', color: '#666', lineHeight: 1.5 }}>{tutorial.description}</p>
              
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.25rem', color: '#666', fontSize: '0.9rem' }}>
                  <Clock size={16} />
                  {tutorial.duration}
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.25rem', color: '#666', fontSize: '0.9rem' }}>
                  <Star size={16} />
                  {tutorial.difficulty}
                </div>
              </div>

              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span style={{ color: '#666', fontSize: '0.9rem' }}>
                  {tutorial.stepCount} steps
                </span>
                <Link 
                  to={`/tutorials/${tutorial.id}`}
                  className="btn btn-primary"
                  style={{ padding: '0.5rem 1rem', fontSize: '0.9rem' }}
                >
                  {tutorial.premium ? 'Unlock' : 'Start Tutorial'}
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default TutorialsPage;