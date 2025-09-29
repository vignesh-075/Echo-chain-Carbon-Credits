const express = require('express');
const router = express.Router();

// Mock leaderboard data
const mockLeaderboard = {
  ecoScore: [
    { rank: 1, address: 'ALICE123...WXYZ', name: 'EcoWarrior Alice', score: 2450, badge: '👑' },
    { rank: 2, address: 'BOB456...ABCD', name: 'GreenBob', score: 2180, badge: '🥈' },
    { rank: 3, address: 'CAROL789...EFGH', name: 'CarbonCarol', score: 1950, badge: '🥉' },
    { rank: 4, address: 'DAVE012...IJKL', name: 'SustainableDave', score: 1720, badge: '🏆' },
    { rank: 5, address: 'EVE345...MNOP', name: 'EcoEve', score: 1580, badge: '⭐' }
  ],
  co2Offset: [
    { rank: 1, address: 'ALICE123...WXYZ', name: 'EcoWarrior Alice', score: 450, badge: '👑' },
    { rank: 2, address: 'CAROL789...EFGH', name: 'CarbonCarol', score: 380, badge: '🥈' },
    { rank: 3, address: 'BOB456...ABCD', name: 'GreenBob', score: 320, badge: '🥉' },
    { rank: 4, address: 'FRANK678...QRST', name: 'ForestFrank', score: 280, badge: '🏆' },
    { rank: 5, address: 'EVE345...MNOP', name: 'EcoEve', score: 250, badge: '⭐' }
  ],
  creditsOwned: [
    { rank: 1, address: 'BOB456...ABCD', name: 'GreenBob', score: 89, badge: '👑' },
    { rank: 2, address: 'ALICE123...WXYZ', name: 'EcoWarrior Alice', score: 76, badge: '🥈' },
    { rank: 3, address: 'DAVE012...IJKL', name: 'SustainableDave', score: 65, badge: '🥉' },
    { rank: 4, address: 'CAROL789...EFGH', name: 'CarbonCarol', score: 58, badge: '🏆' },
    { rank: 5, address: 'FRANK678...QRST', name: 'ForestFrank', score: 52, badge: '⭐' }
  ]
};

// Get leaderboard by category
router.get('/:category', (req, res) => {
  const { category } = req.params;
  const { limit = 10 } = req.query;
  
  if (!mockLeaderboard[category]) {
    return res.status(400).json({ 
      error: 'Invalid category',
      validCategories: Object.keys(mockLeaderboard)
    });
  }
  
  const leaderboard = mockLeaderboard[category].slice(0, parseInt(limit));
  
  res.json({
    success: true,
    category,
    leaderboard,
    total: mockLeaderboard[category].length
  });
});

// Get user rank in specific category
router.get('/:category/rank/:address', (req, res) => {
  const { category, address } = req.params;
  
  if (!mockLeaderboard[category]) {
    return res.status(400).json({ 
      error: 'Invalid category',
      validCategories: Object.keys(mockLeaderboard)
    });
  }
  
  const userEntry = mockLeaderboard[category].find(entry => entry.address === address);
  
  if (!userEntry) {
    return res.json({
      success: true,
      address,
      category,
      rank: null,
      message: 'User not found in leaderboard'
    });
  }
  
  res.json({
    success: true,
    address,
    category,
    rank: userEntry.rank,
    score: userEntry.score,
    badge: userEntry.badge
  });
});

// Get all categories for a user
router.get('/user/:address', (req, res) => {
  const { address } = req.params;
  
  const userStats = {};
  
  Object.keys(mockLeaderboard).forEach(category => {
    const userEntry = mockLeaderboard[category].find(entry => entry.address === address);
    userStats[category] = userEntry ? {
      rank: userEntry.rank,
      score: userEntry.score,
      badge: userEntry.badge
    } : null;
  });
  
  res.json({
    success: true,
    address,
    stats: userStats
  });
});

// Get weekly challenges
router.get('/challenges/weekly', (req, res) => {
  const challenges = [
    {
      id: 1,
      title: 'Offset 10 Tons CO₂',
      description: 'Purchase carbon credits worth 10 tons of CO₂ offset',
      progress: 6,
      target: 10,
      reward: 200,
      icon: '🌱',
      expiresAt: '2024-12-31T23:59:59Z'
    },
    {
      id: 2,
      title: 'Climb 5 Ranks',
      description: 'Improve your leaderboard position by 5 ranks',
      progress: 2,
      target: 5,
      reward: 150,
      icon: '🏆',
      expiresAt: '2024-12-31T23:59:59Z'
    },
    {
      id: 3,
      title: 'Refer 3 Friends',
      description: 'Invite friends to join the EcoChain platform',
      progress: 1,
      target: 3,
      reward: 300,
      icon: '👥',
      expiresAt: '2024-12-31T23:59:59Z'
    }
  ];
  
  res.json({
    success: true,
    challenges
  });
});

// Update challenge progress
router.post('/challenges/:id/progress', (req, res) => {
  const { id } = req.params;
  const { progress } = req.body;
  
  res.json({
    success: true,
    message: 'Challenge progress updated',
    challengeId: parseInt(id),
    newProgress: progress,
    updatedAt: new Date().toISOString()
  });
});

module.exports = router;
