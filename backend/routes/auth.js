const express = require('express');
const router = express.Router();

// Mock authentication routes for demo
router.post('/connect-wallet', (req, res) => {
  const { walletAddress } = req.body;
  
  if (!walletAddress) {
    return res.status(400).json({ error: 'Wallet address is required' });
  }
  
  // In a real implementation, verify wallet signature
  res.json({
    success: true,
    message: 'Wallet connected successfully',
    user: {
      address: walletAddress,
      connectedAt: new Date().toISOString()
    }
  });
});

router.post('/disconnect-wallet', (req, res) => {
  res.json({
    success: true,
    message: 'Wallet disconnected successfully'
  });
});

module.exports = router;
