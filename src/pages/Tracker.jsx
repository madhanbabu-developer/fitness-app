import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { TrendingDown, TrendingUp, Trophy } from 'lucide-react';
import Button from '../components/Button';
import './Tracker.css';

// Removed initial dummy data
const Tracker = () => {
  const [isConfigured, setIsConfigured] = useState(false);
  const [data, setData] = useState([]);
  const [goalWeight, setGoalWeight] = useState('');
  const [startWeight, setStartWeight] = useState('');
  const [newLog, setNewLog] = useState('');

  const handleSetup = (e) => {
    e.preventDefault();
    const start = parseFloat(startWeight);
    const goal = parseFloat(goalWeight);
    if (!start || !goal) return;
    
    setData([{ date: 'Start', weight: start }]);
    setGoalWeight(goal);
    setIsConfigured(true);
  };

  const handleReset = () => {
    setIsConfigured(false);
    setData([]);
    setStartWeight('');
    setGoalWeight('');
  };

  const handleAddLog = (e) => {
    e.preventDefault();
    const val = parseFloat(newLog);
    if (!val) return;
    
    setData([...data, { 
      date: `Update ${data.length}`, 
      weight: val 
    }]);
    setNewLog('');
  };

  let currentWeight = 0;
  let initialWeight = 0;
  let isGain = false;
  let totalChange = 0;
  let remaining = 0;
  let progressPercent = 0;

  if (isConfigured && data.length > 0) {
    currentWeight = data[data.length - 1].weight;
    initialWeight = data[0].weight;
    
    isGain = goalWeight > initialWeight;
    totalChange = Math.abs(currentWeight - initialWeight);
    remaining = Math.abs(goalWeight - currentWeight);
    // If goal is already reached or surpassed at start, avoid division by zero
    const totalGoalDiff = Math.abs(goalWeight - initialWeight);
    if (totalGoalDiff === 0) {
      progressPercent = 100;
    } else {
      progressPercent = Math.min(100, Math.max(0, (totalChange / totalGoalDiff) * 100));
    }
  }

  const getMotivationalMessage = () => {
    if (progressPercent >= 100) return "Goal Achieved! You are a machine!";
    if (progressPercent > 75) return "Almost there! Keep grinding!";
    if (progressPercent > 50) return "Halfway done. The hard work is paying off.";
    if (progressPercent > 25) return "Solid start. Consistency is the key.";
    return "The journey of a thousand miles begins with one step.";
  };

  return (
    <div className="page tracker-page">
      <div className="container">
        
        <motion.div 
          className="tracker-header"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <h1>Goal Tracker</h1>
          <p className="subtitle">Visualize your progress. Numbers never lie.</p>
        </motion.div>

        {!isConfigured ? (
          <motion.div 
            className="setup-panel"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
          >
            <h2>Configure Your Tracker</h2>
            <p>Enter your starting metrics to begin your journey.</p>
            <form onSubmit={handleSetup} className="setup-form">
              <div className="input-group">
                <label>Current Weight (kg)</label>
                <input 
                  type="number" 
                  step="0.1" 
                  value={startWeight} 
                  onChange={(e) => setStartWeight(e.target.value)} 
                  required 
                />
              </div>
              <div className="input-group">
                <label>Goal Weight (kg)</label>
                <input 
                  type="number" 
                  step="0.1" 
                  value={goalWeight} 
                  onChange={(e) => setGoalWeight(e.target.value)} 
                  required 
                />
              </div>
              <Button type="submit" className="w-full mt-4">Initialize Tracker</Button>
            </form>
          </motion.div>
        ) : (
          <div className="tracker-grid">
          
          <motion.div 
            className="tracker-sidebar"
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            <div className="stat-card highlight">
              <Trophy className="stat-icon" />
              <div className="stat-info">
                <span className="stat-label">Goal Weight</span>
                <span className="stat-val">{goalWeight} kg</span>
              </div>
            </div>

            <div className="stat-card">
              {isGain ? <TrendingUp className="stat-icon text-green" /> : <TrendingDown className="stat-icon text-green" />}
              <div className="stat-info">
                <span className="stat-label">Total {isGain ? 'Gained' : 'Lost'}</span>
                <span className="stat-val text-green">{totalChange.toFixed(1)} kg</span>
              </div>
            </div>

            <div className="stat-card">
              <TrendingUp className="stat-icon text-muted" />
              <div className="stat-info">
                <span className="stat-label">Current Weight</span>
                <span className="stat-val">{currentWeight.toFixed(1)} kg</span>
              </div>
            </div>

            <div className="log-panel">
              <h3>Log New Weight</h3>
              <form onSubmit={handleAddLog} className="log-form">
                <input 
                  type="number" 
                  step="0.1" 
                  value={newLog} 
                  onChange={(e) => setNewLog(e.target.value)} 
                  placeholder="e.g. 80.5" 
                  required 
                />
                <Button type="submit">Log</Button>
              </form>
            </div>
          </motion.div>

          <motion.div 
            className="tracker-main"
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <div className="progress-section">
              <div className="progress-header">
                <h3>Journey to Goal ({progressPercent.toFixed(0)}%)</h3>
                <span>{remaining.toFixed(1)} kg remaining</span>
              </div>
              <div className="progress-bar-container">
                <div 
                  className="progress-fill" 
                  style={{ width: `${progressPercent}%` }}
                ></div>
              </div>
              <p className="motivational-msg">"{getMotivationalMessage()}"</p>
            </div>

            <div className="chart-container">
              <h3>Weight Timeline</h3>
              <div className="chart-wrapper">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={data} margin={{ top: 20, right: 30, left: 0, bottom: 0 }}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#2a2a2a" vertical={false} />
                    <XAxis dataKey="date" stroke="#a3a3a3" />
                    <YAxis domain={['dataMin - 2', 'dataMax + 2']} stroke="#a3a3a3" />
                    <Tooltip 
                      cursor={{ fill: 'rgba(230, 57, 70, 0.1)' }}
                      contentStyle={{ backgroundColor: '#141414', borderColor: '#e63946', color: '#fff' }}
                      itemStyle={{ color: '#ff003c' }}
                    />
                    <Bar 
                      dataKey="weight" 
                      fill="url(#colorRed)" 
                      radius={[4, 4, 0, 0]} 
                      barSize={40}
                    />
                    <defs>
                      <linearGradient id="colorRed" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="#ff4d4f" stopOpacity={1}/>
                        <stop offset="100%" stopColor="#e63946" stopOpacity={0.8}/>
                      </linearGradient>
                    </defs>
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>
          </motion.div>

        </div>
        )}
        
        {isConfigured && (
          <div className="tracker-actions" style={{ marginTop: '40px', textAlign: 'center' }}>
            <Button variant="outline" onClick={handleReset}>Reset Tracker</Button>
          </div>
        )}

      </div>
    </div>
  );
};

export default Tracker;
