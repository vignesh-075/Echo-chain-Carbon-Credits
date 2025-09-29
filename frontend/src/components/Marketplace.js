import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { ShoppingCart, Filter, Search, MapPin, Calendar } from 'lucide-react';
import { useToast } from './ToastProvider';
import { CardSkeleton } from './Skeleton';

const Marketplace = ({ userAddress, algodClient }) => {
  const [listings, setListings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterType, setFilterType] = useState('all');
  const { addToast } = useToast();

  // Mock carbon credit listings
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
      image: '🌳',
      expiry: '2024-12-31'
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
      image: '☀️',
      expiry: '2024-11-15'
    },
    {
      id: 3,
      title: 'Ocean Cleanup Initiative',
      description: 'Removing plastic waste from Pacific Ocean',
      price: 35,
      co2Amount: 15,
      projectType: 'Ocean Conservation',
      location: 'Pacific Ocean',
      seller: 'OCEAN789...IJKL',
      verified: true,
      image: '🌊',
      expiry: '2024-10-20'
    },
    {
      id: 4,
      title: 'Wind Energy Project',
      description: 'Offshore wind turbines in North Sea',
      price: 22,
      co2Amount: 8,
      projectType: 'Renewable Energy',
      location: 'Netherlands',
      seller: 'WIND012...MNOP',
      verified: true,
      image: '💨',
      expiry: '2024-12-01'
    },
    {
      id: 5,
      title: 'Mangrove Restoration',
      description: 'Restoring coastal mangrove ecosystems',
      price: 28,
      co2Amount: 12,
      projectType: 'Ecosystem Restoration',
      location: 'Philippines',
      seller: 'MANGO345...QRST',
      verified: true,
      image: '🌿',
      expiry: '2024-11-30'
    },
    {
      id: 6,
      title: 'Biogas Plant Development',
      description: 'Converting agricultural waste to clean energy',
      price: 20,
      co2Amount: 6,
      projectType: 'Waste Management',
      location: 'Kenya',
      seller: 'BIOGAS678...UVWX',
      verified: true,
      image: '♻️',
      expiry: '2024-10-15'
    }
  ];

  useEffect(() => {
    loadListings();
  }, []);

  const loadListings = async () => {
    setLoading(true);
    // Simulate API call
    setTimeout(() => {
      setListings(mockListings);
      setLoading(false);
    }, 1500);
  };

  const handlePurchase = async (listing) => {
    try {
      // In a real implementation, this would interact with the smart contract
      addToast({ type: 'info', message: `Processing purchase of ${listing.co2Amount}t CO₂ for ${listing.price} ALGO…` });
      
      // Simulate transaction
      console.log('Transaction details:', {
        buyer: userAddress,
        seller: listing.seller,
        amount: listing.co2Amount,
        price: listing.price,
        projectId: listing.id
      });
      await new Promise((r) => setTimeout(r, 1000));
      addToast({ type: 'success', message: 'Purchase successful! Credits added to your account.' });
    } catch (error) {
      console.error('Purchase failed:', error);
      addToast({ type: 'error', message: 'Purchase failed. Please try again.' });
    }
  };

  const filteredListings = listings.filter(listing => {
    const matchesSearch = listing.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         listing.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         listing.location.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesFilter = filterType === 'all' || listing.projectType === filterType;
    
    return matchesSearch && matchesFilter;
  });

  const projectTypes = [...new Set(listings.map(listing => listing.projectType))];

  return (
    <motion.div 
      className="marketplace"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
    >
      <div className="marketplace-header">
        <h1>🛒 Carbon Credit Marketplace</h1>
        <p>Buy verified carbon credits from environmental projects worldwide</p>
      </div>

      <div className="marketplace-controls">
        <div className="search-bar">
          <Search size={20} />
          <input
            type="text"
            placeholder="Search projects, locations, or types..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        
        <div className="filter-dropdown">
          <Filter size={20} />
          <select 
            value={filterType} 
            onChange={(e) => setFilterType(e.target.value)}
          >
            <option value="all">All Project Types</option>
            {projectTypes.map(type => (
              <option key={type} value={type}>{type}</option>
            ))}
          </select>
        </div>
      </div>

      {loading ? (
        <div className="credit-listings">
          {Array.from({ length: 6 }).map((_, idx) => (
            <CardSkeleton key={idx} />
          ))}
        </div>
      ) : (
        <div className="credit-listings">
          {filteredListings.map((listing, index) => (
            <motion.div 
              key={listing.id}
              className="credit-card"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ scale: 1.02 }}
            >
              <div className="credit-header">
                <div className="project-icon">{listing.image}</div>
                <div className="verification-badge">
                  {listing.verified && <span className="verified">✅ Verified</span>}
                </div>
              </div>
              
              <h4>{listing.title}</h4>
              <p className="credit-description">{listing.description}</p>
              
              <div className="credit-details">
                <div className="detail-item">
                  <MapPin size={16} />
                  <span>{listing.location}</span>
                </div>
                <div className="detail-item">
                  <Calendar size={16} />
                  <span>Expires: {listing.expiry}</span>
                </div>
              </div>
              
              <div className="credit-metrics">
                <div className="metric">
                  <span className="metric-value">{listing.co2Amount}</span>
                  <span className="metric-label">Tons CO₂</span>
                </div>
                <div className="metric">
                  <span className="metric-value">{listing.price}</span>
                  <span className="metric-label">ALGO</span>
                </div>
                <div className="metric">
                  <span className="metric-value">{(listing.price / listing.co2Amount).toFixed(1)}</span>
                  <span className="metric-label">ALGO/Ton</span>
                </div>
              </div>
              
              <div className="seller-info">
                <span>Seller: {listing.seller}</span>
              </div>
              
              <button 
                className="buy-btn"
                onClick={() => handlePurchase(listing)}
              >
                <ShoppingCart size={18} />
                Purchase Credits
              </button>
            </motion.div>
          ))}
        </div>
      )}

      {filteredListings.length === 0 && !loading && (
        <div className="no-results">
          <h3>No carbon credits found</h3>
          <p>Try adjusting your search or filter criteria</p>
        </div>
      )}
    </motion.div>
  );
};

export default Marketplace;
