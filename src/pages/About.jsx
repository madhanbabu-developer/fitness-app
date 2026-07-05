import React from 'react';
import { motion } from 'framer-motion';
import { Target, Heart, Zap, ShieldCheck } from 'lucide-react';
import aboutImg from '../assets/about_gym.png';
import './About.css';

const About = () => {
  const fadeIn = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
  };

  return (
    <div className="page about-page">
      <div className="container">
        <motion.div 
          className="about-header"
          initial="hidden"
          animate="visible"
          variants={fadeIn}
        >
          <h1>About <span className="text-accent">FlexFit</span></h1>
          <p className="subtitle">Our mission is to arm you with the ultimate tools to forge your dream physique and unlock your true potential.</p>
        </motion.div>

        <div className="about-content">
          <motion.div 
            className="mission-section"
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="mission-text">
              <h2>The Mission</h2>
              <p>
                We believe that fitness isn't just about moving weights; it's about discipline, mental fortitude, and precise execution. FlexFit was built to eliminate the guesswork from your diet and training. With our advanced calculators and tracking systems, you get personalized, actionable data that drives real results. No fluff, just the iron truth.
              </p>
            </div>
            <div className="mission-image">
              <img src={aboutImg} alt="Motivated athlete in dark gym" />
            </div>
          </motion.div>

          <motion.div 
            className="benefits-grid"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, staggerChildren: 0.2 }}
          >
            <div className="benefit-card">
              <Target className="benefit-icon" />
              <h3>Precision Goals</h3>
              <p>Set specific deadlines and macro targets tailored exactly to your body type and objective.</p>
            </div>
            <div className="benefit-card">
              <Heart className="benefit-icon" />
              <h3>Holistic Health</h3>
              <p>Promote cardiovascular strength and longevity alongside muscular hypertrophy.</p>
            </div>
            <div className="benefit-card">
              <Zap className="benefit-icon" />
              <h3>Dynamic Energy</h3>
              <p>Optimize your dietary intake to maintain peak energy levels throughout your most grueling workouts.</p>
            </div>
            <div className="benefit-card">
              <ShieldCheck className="benefit-icon" />
              <h3>Data Reliability</h3>
              <p>Our algorithms use scientifically validated formulas (like Mifflin-St Jeor) to ensure maximum accuracy.</p>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default About;
