const express = require('express');
const router = express.Router();

// Carbon footprint calculation factors
const EMISSION_FACTORS = {
  transportation: {
    car: 0.4, // kg CO2 per mile
    flight: 0.9, // kg CO2 per hour
    publicTransport: 0.1 // kg CO2 per hour
  },
  energy: {
    electricity: 0.5, // kg CO2 per dollar
    gas: 0.2, // kg CO2 per dollar
    heating: 0.3 // kg CO2 per dollar
  },
  lifestyle: {
    shopping: 0.1, // kg CO2 per dollar
    food: 0.3, // kg CO2 per dollar
    waste: 0.2 // kg CO2 per bag
  }
};

// Calculate carbon footprint
router.post('/calculate', (req, res) => {
  try {
    const { transportation, energy, lifestyle } = req.body;
    
    if (!transportation || !energy || !lifestyle) {
      return res.status(400).json({ error: 'Missing required data categories' });
    }
    
    // Calculate emissions by category
    const transportationCO2 = 
      (transportation.carMiles || 0) * EMISSION_FACTORS.transportation.car +
      (transportation.flights || 0) * EMISSION_FACTORS.transportation.flight +
      (transportation.publicTransport || 0) * EMISSION_FACTORS.transportation.publicTransport * 52; // weekly to annual
    
    const energyCO2 = 
      (energy.electricity || 0) * EMISSION_FACTORS.energy.electricity * 12 + // monthly to annual
      (energy.gas || 0) * EMISSION_FACTORS.energy.gas * 12 +
      (energy.heating || 0) * EMISSION_FACTORS.energy.heating * 12;
    
    const lifestyleCO2 = 
      (lifestyle.shopping || 0) * EMISSION_FACTORS.lifestyle.shopping * 12 + // monthly to annual
      (lifestyle.food || 0) * EMISSION_FACTORS.lifestyle.food * 12 +
      (lifestyle.waste || 0) * EMISSION_FACTORS.lifestyle.waste * 52; // weekly to annual
    
    const totalCO2 = (transportationCO2 + energyCO2 + lifestyleCO2) / 1000; // Convert to tons
    const offsetCost = Math.ceil(totalCO2 * 25); // 25 ALGO per ton
    
    // Generate recommendations
    const recommendations = [];
    if (transportationCO2 > energyCO2 && transportationCO2 > lifestyleCO2) {
      recommendations.push('Consider using public transportation or electric vehicles');
      recommendations.push('Reduce air travel when possible');
    }
    if (energyCO2 > 500) {
      recommendations.push('Switch to renewable energy sources');
      recommendations.push('Improve home insulation and energy efficiency');
    }
    if (lifestyleCO2 > 300) {
      recommendations.push('Buy local and sustainable products');
      recommendations.push('Reduce food waste and consider plant-based meals');
    }
    
    res.json({
      success: true,
      footprint: {
        total: Math.round(totalCO2 * 10) / 10,
        breakdown: {
          transportation: Math.round(transportationCO2 / 1000 * 10) / 10,
          energy: Math.round(energyCO2 / 1000 * 10) / 10,
          lifestyle: Math.round(lifestyleCO2 / 1000 * 10) / 10
        },
        offsetCost,
        recommendations,
        calculatedAt: new Date().toISOString()
      }
    });
  } catch (error) {
    res.status(500).json({
      error: 'Calculation failed',
      message: error.message
    });
  }
});

// Get carbon offset projects
router.get('/projects', (req, res) => {
  const projects = [
    {
      id: 1,
      name: 'Amazon Rainforest Conservation',
      location: 'Brazil',
      type: 'Forest Conservation',
      co2Offset: 15420,
      status: 'Active',
      participants: 234,
      description: 'Protecting and restoring Amazon rainforest ecosystems',
      verificationStandard: 'VCS',
      pricePerTon: 25
    },
    {
      id: 2,
      name: 'Solar Farm Development',
      location: 'India',
      type: 'Renewable Energy',
      co2Offset: 8750,
      status: 'Active',
      participants: 156,
      description: 'Large-scale solar energy generation in rural areas',
      verificationStandard: 'Gold Standard',
      pricePerTon: 18
    },
    {
      id: 3,
      name: 'Ocean Cleanup Initiative',
      location: 'Pacific Ocean',
      type: 'Ocean Conservation',
      co2Offset: 12300,
      status: 'Active',
      participants: 89,
      description: 'Removing plastic waste and protecting marine ecosystems',
      verificationStandard: 'VCS',
      pricePerTon: 35
    }
  ];
  
  res.json({
    success: true,
    projects,
    total: projects.length
  });
});

// Get project details
router.get('/projects/:id', (req, res) => {
  const { id } = req.params;
  
  // Mock project details
  const project = {
    id: parseInt(id),
    name: 'Amazon Rainforest Conservation',
    location: 'Brazil',
    coordinates: { lat: -3.4653, lng: -62.2159 },
    type: 'Forest Conservation',
    co2Offset: 15420,
    status: 'Active',
    participants: 234,
    description: 'This project focuses on protecting and restoring Amazon rainforest ecosystems through community-based conservation efforts.',
    verificationStandard: 'VCS',
    pricePerTon: 25,
    images: ['forest1.jpg', 'forest2.jpg'],
    timeline: {
      start: '2023-01-01',
      end: '2025-12-31'
    },
    impact: {
      treesPlanted: 50000,
      areaProtected: 1000, // hectares
      communitiesSupported: 15
    }
  };
  
  res.json({
    success: true,
    project
  });
});

module.exports = router;
