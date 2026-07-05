import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Activity, Flame, ShieldAlert, CheckCircle2 } from 'lucide-react';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip as RechartsTooltip } from 'recharts';
import Button from '../components/Button';
import calcImg from '../assets/calc_gym.png';
import './Calculator.css';

const Calculator = () => {
  const [formData, setFormData] = useState({
    weight: '',
    height: '',
    age: '',
    gender: 'male',
    goal: 'loss',
    duration: '', // in weeks
    activity: 'moderate',
  });

  const [results, setResults] = useState(null);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const calculate = (e) => {
    e.preventDefault();
    const { weight, height, age, gender, goal, duration, activity } = formData;
    
    // Parse to floats
    const w = parseFloat(weight);
    const h = parseFloat(height);
    const a = parseInt(age);
    const weeks = parseInt(duration);

    if (!w || !h || !a || !weeks) return;

    // BMI
    const bmi = w / Math.pow(h / 100, 2);

    // BMR (Mifflin-St Jeor)
    let bmr = 10 * w + 6.25 * h - 5 * a;
    bmr += gender === 'male' ? 5 : -161;

    // Activity Multiplier
    const multipliers = {
      low: 1.2,
      moderate: 1.55,
      high: 1.725
    };
    const tdee = bmr * multipliers[activity];

    // Goal adjustments
    let dailyTarget = tdee;
    let weightChangeKg = 0;
    
    // 1kg fat ~= 7700 calories
    // Expected weekly loss/gain based on moderate deficit/surplus (500 cal/day = 3500/week ~= 0.45kg)
    if (goal === 'loss') {
      dailyTarget -= 500;
      weightChangeKg = -0.45 * weeks;
    } else if (goal === 'gain') {
      dailyTarget += 500;
      weightChangeKg = 0.45 * weeks;
    }

    const totalCals = Math.abs(tdee - dailyTarget) * 7 * weeks;
    const isRealistic = (Math.abs(weightChangeKg) / weeks) <= 1.0; // Max 1kg change per week is safe

    // Diet Macros (Generic high protein)
    const protein = w * 2.2; // roughly 2.2g per kg (or 1g per lb)
    const fats = w * 0.8; // 0.8g per kg
    const proteinCals = protein * 4;
    const fatCals = fats * 9;
    const carbCals = dailyTarget - proteinCals - fatCals;
    const carbs = carbCals / 4;

    setResults({
      bmi: bmi.toFixed(1),
      bmr: Math.round(bmr),
      tdee: Math.round(tdee),
      dailyTarget: Math.round(dailyTarget),
      totalDeficitSurplus: Math.round(totalCals),
      weightChangeProjected: weightChangeKg.toFixed(1),
      isRealistic,
      macros: { p: Math.round(protein), f: Math.round(fats), c: Math.round(carbs) },
      goalType: goal
    });
  };

  const macroData = results ? [
    { name: 'Protein', value: results.macros.p, color: '#3b82f6' },
    { name: 'Carbs', value: results.macros.c, color: '#f59e0b' },
    { name: 'Fats', value: results.macros.f, color: '#ef4444' }
  ] : [];

  return (
    <div className="page calculator-page">
      <div className="container">
        
        <div className="calc-layout">
          <motion.div 
            className="calc-form-panel"
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
          >
            <div className="calc-image-wrapper">
              <img src={calcImg} alt="Shaker and measuring tape" />
            </div>
            <h1>Macro Calculator</h1>
            <p className="subtitle">Precision calorie and macronutrient computation.</p>
            
            <form onSubmit={calculate} className="calc-form">
              <div className="form-row">
                <div className="input-group-col">
                  <label>Weight (kg)</label>
                  <input type="number" name="weight" value={formData.weight} onChange={handleChange} required />
                </div>
                <div className="input-group-col">
                  <label>Height (cm)</label>
                  <input type="number" name="height" value={formData.height} onChange={handleChange} required />
                </div>
              </div>

              <div className="form-row">
                <div className="input-group-col">
                  <label>Age</label>
                  <input type="number" name="age" value={formData.age} onChange={handleChange} required />
                </div>
                <div className="input-group-col">
                  <label>Gender</label>
                  <select name="gender" value={formData.gender} onChange={handleChange}>
                    <option value="male">Male</option>
                    <option value="female">Female</option>
                  </select>
                </div>
              </div>

              <div className="input-group-col">
                <label>Activity Level</label>
                <select name="activity" value={formData.activity} onChange={handleChange}>
                  <option value="low">Low (Sedentary)</option>
                  <option value="moderate">Moderate (3-5 days/week)</option>
                  <option value="high">High (6-7 days/week / Active job)</option>
                </select>
              </div>

              <div className="form-row">
                <div className="input-group-col">
                  <label>Primary Goal</label>
                  <select name="goal" value={formData.goal} onChange={handleChange}>
                    <option value="loss">Weight Loss</option>
                    <option value="maintain">Maintenance</option>
                    <option value="gain">Muscle Gain</option>
                  </select>
                </div>
                <div className="input-group-col">
                  <label>Duration (Weeks)</label>
                  <input type="number" name="duration" value={formData.duration} onChange={handleChange} required min="1" max="52" />
                </div>
              </div>

              <Button type="submit" className="w-full mt-4">Generate Plan</Button>
            </form>
          </motion.div>

          <motion.div 
            className="calc-results-panel"
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            {results ? (
              <div className="results-content">
                <h2>Your Protocol</h2>
                
                <div className="result-cards">
                  <div className="res-card primary-res">
                    <span className="res-label">Daily Target</span>
                    <span className="res-val">{results.dailyTarget} <small>kcal</small></span>
                  </div>
                  <div className="res-card">
                    <span className="res-label">Maintenance (TDEE)</span>
                    <span className="res-val">{results.tdee} <small>kcal</small></span>
                  </div>
                </div>

                <div className="macros-breakdown layout-pie">
                  <div className="macro-list">
                    <h3>Macronutrients</h3>
                    <div className="macro-row">
                      <div className="macro-item"><div className="m-color prot"></div> <strong>{results.macros.p}g</strong> Protein</div>
                      <div className="macro-item"><div className="m-color carb"></div> <strong>{results.macros.c}g</strong> Carbs</div>
                      <div className="macro-item"><div className="m-color fat"></div> <strong>{results.macros.f}g</strong> Fats</div>
                    </div>
                  </div>
                  <div className="pie-container">
                    <ResponsiveContainer width="100%" height={200}>
                      <PieChart>
                        <Pie
                          data={macroData}
                          innerRadius={60}
                          outerRadius={80}
                          paddingAngle={5}
                          dataKey="value"
                          stroke="none"
                        >
                          {macroData.map((entry, index) => (
                            <Cell key={`cell-${index}`} fill={entry.color} />
                          ))}
                        </Pie>
                        <RechartsTooltip 
                          contentStyle={{ backgroundColor: '#141414', borderColor: '#e63946', borderRadius: '4px' }}
                          itemStyle={{ color: '#fff' }}
                        />
                      </PieChart>
                    </ResponsiveContainer>
                  </div>
                </div>

                <div className="insights-box">
                  <h3>Analysis & Projections</h3>
                  <ul>
                    <li><strong>BMI:</strong> {results.bmi}</li>
                    <li><strong>Goal Feasibility:</strong> {
                      results.goalType === 'maintain' ? <span className="text-green"><CheckCircle2 size={16}/> Perfect</span> :
                      results.isRealistic ? <span className="text-green"><CheckCircle2 size={16}/> Realistic & Safe</span> : 
                      <span className="text-red"><ShieldAlert size={16}/> Aggressive Timeline</span>
                    }</li>
                    <li><strong>Projected Change:</strong> {results.weightChangeProjected} kg over {formData.duration} weeks</li>
                  </ul>
                  
                  <h4>Diet Recommendations</h4>
                  <p className="rec-text">Focus on lean proteins (chicken breast, eggs, whey), complex carbs (oats, sweet potato, rice), and healthy fats (avocado, nuts).</p>
                  
                  <h4>Training Recommendations</h4>
                  <p className="rec-text">
                    {results.goalType === 'loss' ? 'Emphasize a mix of Heavy Strength Training (to preserve muscle) and LISS/HIIT Cardio.' : 
                     results.goalType === 'gain' ? 'Focus on Progressive Overload via compound movements. Minimize excessive cardio.' : 
                     'Maintain standard hypertrophy training with 2-3 sessions of moderate cardio per week.'}
                  </p>
                </div>
              </div>
            ) : (
              <div className="empty-results">
                <Activity size={60} className="empty-icon text-muted" />
                <h3>Awaiting Inputs</h3>
                <p>Fill out your biometric data to generate your custom protocol.</p>
              </div>
            )}
          </motion.div>
        </div>

      </div>
    </div>
  );
};

export default Calculator;
