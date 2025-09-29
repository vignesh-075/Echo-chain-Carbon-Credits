const express = require('express');
const router = express.Router();

// Mock marketplace data
const mockListings = [
  {
    id: 1,
    title: 'Amazon Rainforest Conservation',
    description: 'Protecting 1000 hectares of Amazon rainforest',
    price: 25,
    co2Amount: 10,
    projectType: 'Forest Conservation',
    location: 'Brazil',
    seller: 'FOREST123...ABCD',
    verified: true,
    expiry: '2024-12-31',
    createdAt: new Date().toISOString()
  },
  {
    id: 2,
    title: 'Solar Farm Development',
    description: 'Clean energy generation in rural India',
    price: 18,
    co2Amount: 5,
    projectType: 'Renewable Energy',
    location: 'India',
    seller: 'SOLAR456...EFGH',
    verified: true,
    expiry: '2024-11-15',
    createdAt: new Date().toISOString()
  }
];

// Get all marketplace listings
router.get('/listings', (req, res) => {
  const { projectType, location, minPrice, maxPrice } = req.query;
  
  let filteredListings = [...mockListings];
  
  if (projectType) {
    filteredListings = filteredListings.filter(listing => 
      listing.projectType.toLowerCase().includes(projectType.toLowerCase())
    );
  }
  
  if (location) {
    filteredListings = filteredListings.filter(listing => 
      listing.location.toLowerCase().includes(location.toLowerCase())
    );
  }
  
  if (minPrice) {
    filteredListings = filteredListings.filter(listing => 
      listing.price >= parseFloat(minPrice)
    );
  }
  
  if (maxPrice) {
    filteredListings = filteredListings.filter(listing => 
      listing.price <= parseFloat(maxPrice)
    );
  }
  
  res.json({
    success: true,
    listings: filteredListings,
    total: filteredListings.length
  });
});

// Create new listing
router.post('/listings', (req, res) => {
  const { title, description, price, co2Amount, projectType, location, expiry } = req.body;
  
  if (!title || !price || !co2Amount || !projectType) {
    return res.status(400).json({ error: 'Missing required fields' });
  }
  
  const newListing = {
    id: mockListings.length + 1,
    title,
    description,
    price: parseFloat(price),
    co2Amount: parseFloat(co2Amount),
    projectType,
    location,
    seller: 'USER123...WXYZ',
    verified: false,
    expiry,
    createdAt: new Date().toISOString()
  };
  
  mockListings.push(newListing);
  
  res.json({
    success: true,
    message: 'Listing created successfully',
    listing: newListing
  });
});

// Purchase carbon credits
router.post('/purchase', (req, res) => {
  const { listingId, buyerAddress, amount } = req.body;
  
  if (!listingId || !buyerAddress || !amount) {
    return res.status(400).json({ error: 'Missing required parameters' });
  }
  
  const listing = mockListings.find(l => l.id === parseInt(listingId));
  
  if (!listing) {
    return res.status(404).json({ error: 'Listing not found' });
  }
  
  const totalCost = amount * listing.price;
  const mockTxId = `PURCHASE${Date.now()}`;
  
  res.json({
    success: true,
    message: 'Purchase completed successfully',
    transaction: {
      txId: mockTxId,
      buyer: buyerAddress,
      seller: listing.seller,
      amount,
      totalCost,
      listingId,
      timestamp: new Date().toISOString()
    }
  });
});

// Get marketplace statistics
router.get('/stats', (req, res) => {
  const totalListings = mockListings.length;
  const totalVolume = mockListings.reduce((sum, listing) => sum + (listing.price * listing.co2Amount), 0);
  const averagePrice = totalVolume / mockListings.reduce((sum, listing) => sum + listing.co2Amount, 0);
  
  res.json({
    success: true,
    stats: {
      totalListings,
      totalVolume: Math.round(totalVolume),
      averagePrice: Math.round(averagePrice * 100) / 100,
      activeProjects: mockListings.filter(l => l.verified).length
    }
  });
});

module.exports = router;
