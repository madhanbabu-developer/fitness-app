import React from 'react';
import { motion } from 'framer-motion';
import workoutImg from '../assets/workout.png';
import './Exercises.css';

const exerciseData = [
  { name: 'Barbell Deadlift', target: 'Posterior Chain', difficulty: 'Advanced', desc: 'The king of mass builders. Focus on explosive hinging and maintaining a neutral spine.' },
  { name: 'Bench Press', target: 'Chest, Triceps, Shoulders', difficulty: 'Intermediate', desc: 'Primary upper-body push. Retract scapula, maintain leg drive, and control the eccentric.' },
  { name: 'Barbell Back Squat', target: 'Quadriceps, Glutes', difficulty: 'Advanced', desc: 'Foundation of lower body strength. Keep chest up and drive through your mid-foot.' },
  { name: 'Pull-Ups', target: 'Lats, Biceps', difficulty: 'Intermediate', desc: 'Essential vertical pulling movement. Focus on pulling your elbows down to the floor.' },
  { name: 'Overhead Press', target: 'Shoulders, Triceps', difficulty: 'Intermediate', desc: 'Builds massive shoulders and core stability. Keep glutes tight to protect the lower back.' },
  { name: 'Bulgarian Split Squat', target: 'Quads, Glutes', difficulty: 'Hard', desc: 'Brutal unilateral leg builder. Excellent for correcting imbalances and massive quad growth.' },
];

const Exercises = () => {
  return (
    <div className="page exercises-page">
      <div className="container">
        <motion.div 
          className="exercises-header"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <h1>Exercise <span className="text-accent">Library</span></h1>
          <p className="subtitle">Master the mechanics. Build the foundation.</p>
        </motion.div>

        <div className="exercises-layout">
          <motion.div 
            className="exercises-feature-img"
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <img src={workoutImg} alt="Dumbbells" />
            <div className="img-overlay">
              <h3>Form dictates function.</h3>
            </div>
          </motion.div>

          <div className="exercises-grid">
            {exerciseData.map((ex, idx) => (
              <motion.div 
                className="ex-card"
                key={ex.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: idx * 0.1 }}
                whileHover={{ scale: 1.02 }}
              >
                <h4>{ex.name}</h4>
                <div className="ex-tags">
                  <span className="tag target-tag">{ex.target}</span>
                  <span className={`tag diff-tag diff-${ex.difficulty.toLowerCase()}`}>{ex.difficulty}</span>
                </div>
                <p>{ex.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Exercises;
