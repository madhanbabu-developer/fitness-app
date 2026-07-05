import React from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Activity, Flame, TrendingUp } from 'lucide-react';
import Button from '../components/Button';
import './Home.css';

const Home = () => {
  const navigate = useNavigate();

  const fadeIn = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
  };

  const staggerContainer = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2
      }
    }
  };

  return (
    <div className="page home-page">
      {/* Hero Section */}
      <section className="hero-section">
        <div className="hero-overlay"></div>
        <div className="container hero-content">
          <motion.h1 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
            className="hero-title"
          >
            Transform Your Body,<br />
            <span className="text-accent">Transform Your Life</span>
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4, duration: 0.8 }}
            className="hero-subtitle"
          >
            The ultimate gym tracker with personalized diet plans, goal tracking, and expert tools to forge your best self.
          </motion.p>
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6, duration: 0.5 }}
            className="hero-actions"
          >
            <Button onClick={() => navigate('/tracker')}>Start Now</Button>
            <Button variant="outline" onClick={() => navigate('/calculator')}>Calculate Calories</Button>
          </motion.div>
        </div>
      </section>

      {/* Features Section */}
      <section className="features-section">
        <div className="container">
          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            variants={staggerContainer}
            className="features-grid"
          >
            <motion.div variants={fadeIn} className="feature-card">
              <div className="feature-icon-wrapper">
                <Flame className="feature-icon" />
              </div>
              <h3>Calorie Tracking</h3>
              <p>Precision macronutrient and calorie calculator based on your unique biometric profile and goals.</p>
            </motion.div>
            
            <motion.div variants={fadeIn} className="feature-card">
              <div className="feature-icon-wrapper">
                <TrendingUp className="feature-icon" />
              </div>
              <h3>Progress Analytics</h3>
              <p>Visualize your fitness journey with dynamic charts, weight tracking, and daily motivational insights.</p>
            </motion.div>

            <motion.div variants={fadeIn} className="feature-card">
              <div className="feature-icon-wrapper">
                <Activity className="feature-icon" />
              </div>
              <h3>Diet & Workout Plans</h3>
              <p>Generates actionable, high-protein diet recommendations and suggested split routines.</p>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Motivational Quote Section */}
      <section className="quote-section">
        <div className="container">
          <motion.blockquote 
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            "The hard part isn't getting your body in shape. The hard part is getting your mind in shape."
          </motion.blockquote>
        </div>
      </section>
    </div>
  );
};

export default Home;
