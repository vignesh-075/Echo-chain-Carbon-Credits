import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Calculator, Car, Home, Plane, ShoppingBag } from 'lucide-react';

const CarbonCalculator = ({ userAddress }) => {
  const [formData, setFormData] = useState({
    transportation: {
      carMiles: 0,
      flights: 0,
      publicTransport: 0
    },
    energy: {
      electricity: 0,
      gas: 0,
      heating: 0
    },
    lifestyle: {
      shopping: 0,
      food: 0,
      waste: 0
    }
  });

  const [results, setResults] = useState(null);
  const [calculating, setCalculating] = useState(false);

  const handleInputChange = (category, field, value) => {
    setFormData(prev => ({
      ...prev,
      [category]: {
        ...prev[category],
        [field]: parseFloat(value) || 0
      }
    }));
  };

  const calculateFootprint = async () => {
    setCalculating(true);
    
    // Simulate calculation
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    // Carbon footprint calculation (simplified)
    const transportationCO2 = 
      (formData.transportation.carMiles * 0.4) + 
      (formData.transportation.flights * 0.9) + 
      (formData.transportation.publicTransport * 0.1);
    
    const energyCO2 = 
      (formData.energy.electricity * 0.5) + 
      (formData.energy.gas * 0.2) + 
      (formData.energy.heating * 0.3);
    
    const lifestyleCO2 = 
      (formData.lifestyle.shopping * 0.1) + 
      (formData.lifestyle.food * 0.3) + 
      (formData.lifestyle.waste * 0.2);
    
    const totalCO2 = transportationCO2 + energyCO2 + lifestyleCO2;
    const offsetCost = Math.ceil(totalCO2 * 25); // 25 ALGO per ton
    
    setResults({
      totalCO2: totalCO2.toFixed(1),
      breakdown: {
        transportation: transportationCO2.toFixed(1),
        energy: energyCO2.toFixed(1),
        lifestyle: lifestyleCO2.toFixed(1)
      },
      offsetCost,
      recommendations: [
        'Switch to renewable energy sources',
        'Use public transportation more often',
        'Reduce air travel when possible',
        'Buy local and sustainable products'
      ]
    });
    
    setCalculating(false);
  };

  return (
    <motion.div 
      className="carbon-calculator"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
    >
      <div className="calculator-header">
        <h1>🧮 Carbon Footprint Calculator</h1>
        <p>Calculate your annual carbon footprint and discover offset options</p>
      </div>

      <div className="calculator-content">
        <div className="calculator-form">
          <motion.div 
            className="form-section"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.1 }}
          >
            <h3><Car size={24} /> Transportation</h3>
            <div className="input-group">
              <label>Car Miles per Year</label>
              <input
                type="number"
                placeholder="12000"
                onChange={(e) => handleInputChange('transportation', 'carMiles', e.target.value)}
              />
            </div>
            <div className="input-group">
              <label>Flight Hours per Year</label>
              <input
                type="number"
                placeholder="20"
                onChange={(e) => handleInputChange('transportation', 'flights', e.target.value)}
              />
            </div>
            <div className="input-group">
              <label>Public Transport Hours per Week</label>
              <input
                type="number"
                placeholder="10"
                onChange={(e) => handleInputChange('transportation', 'publicTransport', e.target.value)}
              />
            </div>
          </motion.div>

          <motion.div 
            className="form-section"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
          >
            <h3><Home size={24} /> Energy Usage</h3>
            <div className="input-group">
              <label>Monthly Electricity Bill ($)</label>
              <input
                type="number"
                placeholder="150"
                onChange={(e) => handleInputChange('energy', 'electricity', e.target.value)}
              />
            </div>
            <div className="input-group">
              <label>Monthly Gas Bill ($)</label>
              <input
                type="number"
                placeholder="80"
                onChange={(e) => handleInputChange('energy', 'gas', e.target.value)}
              />
            </div>
            <div className="input-group">
              <label>Monthly Heating/Cooling ($)</label>
              <input
                type="number"
                placeholder="100"
                onChange={(e) => handleInputChange('energy', 'heating', e.target.value)}
              />
            </div>
          </motion.div>

          <motion.div 
            className="form-section"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3 }}
          >
            <h3><ShoppingBag size={24} /> Lifestyle</h3>
            <div className="input-group">
              <label>Monthly Shopping ($)</label>
              <input
                type="number"
                placeholder="500"
                onChange={(e) => handleInputChange('lifestyle', 'shopping', e.target.value)}
              />
            </div>
            <div className="input-group">
              <label>Monthly Food Budget ($)</label>
              <input
                type="number"
                placeholder="400"
                onChange={(e) => handleInputChange('lifestyle', 'food', e.target.value)}
              />
            </div>
            <div className="input-group">
              <label>Waste Generation (bags/week)</label>
              <input
                type="number"
                placeholder="3"
                onChange={(e) => handleInputChange('lifestyle', 'waste', e.target.value)}
              />
            </div>
          </motion.div>

          <motion.button 
            className="calculate-btn"
            onClick={calculateFootprint}
            disabled={calculating}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            {calculating ? (
              <>
                <div className="spinner"></div>
                Calculating...
              </>
            ) : (
              <>
                <Calculator size={20} />
                Calculate My Footprint
              </>
            )}
          </motion.button>
        </div>

        {results && (
          <motion.div 
            className="results-section"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h2>📊 Your Carbon Footprint Results</h2>
            
            <div className="results-summary">
              <div className="total-footprint">
                <h3>{results.totalCO2}</h3>
                <p>Tons CO₂ per Year</p>
              </div>
              <div className="offset-cost">
                <h3>{results.offsetCost}</h3>
                <p>ALGO to Offset</p>
              </div>
            </div>

            <div className="footprint-breakdown">
              <h4>Breakdown by Category</h4>
              <div className="breakdown-bars">
                <div className="breakdown-item">
                  <span>Transportation</span>
                  <div className="progress-bar">
                    <div 
                      className="progress-fill transportation"
                      style={{ width: `${(results.breakdown.transportation / results.totalCO2) * 100}%` }}
                    ></div>
                  </div>
                  <span>{results.breakdown.transportation} tons</span>
                </div>
                <div className="breakdown-item">
                  <span>Energy</span>
                  <div className="progress-bar">
                    <div 
                      className="progress-fill energy"
                      style={{ width: `${(results.breakdown.energy / results.totalCO2) * 100}%` }}
                    ></div>
                  </div>
                  <span>{results.breakdown.energy} tons</span>
                </div>
                <div className="breakdown-item">
                  <span>Lifestyle</span>
                  <div className="progress-bar">
                    <div 
                      className="progress-fill lifestyle"
                      style={{ width: `${(results.breakdown.lifestyle / results.totalCO2) * 100}%` }}
                    ></div>
                  </div>
                  <span>{results.breakdown.lifestyle} tons</span>
                </div>
              </div>
            </div>

            <div className="recommendations">
              <h4>💡 Recommendations to Reduce Your Footprint</h4>
              <ul>
                {results.recommendations.map((rec, index) => (
                  <li key={index}>{rec}</li>
                ))}
              </ul>
            </div>

            <button className="offset-btn">
              🌱 Offset Your Footprint for {results.offsetCost} ALGO
            </button>
          </motion.div>
        )}
      </div>
    </motion.div>
  );
};

export default CarbonCalculator;
