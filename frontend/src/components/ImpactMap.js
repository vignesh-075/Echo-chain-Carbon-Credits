import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Globe, MapPin, TrendingUp, Users } from 'lucide-react';

const ImpactMap = ({ globalStats }) => {
  const [selectedProject, setSelectedProject] = useState(null);
  const [projects, setProjects] = useState([]);

  // Mock environmental projects data
  const mockProjects = [
    {
      id: 1,
      name: 'Amazon Rainforest Conservation',
      location: 'Brazil',
      coordinates: { lat: -3.4653, lng: -62.2159 },
      type: 'Forest Conservation',
      co2Offset: 15420,
      status: 'Active',
      participants: 234,
      icon: '🌳'
    },
    {
      id: 2,
      name: 'Solar Farm Development',
      location: 'India',
      coordinates: { lat: 20.5937, lng: 78.9629 },
      type: 'Renewable Energy',
      co2Offset: 8750,
      status: 'Active',
      participants: 156,
      icon: '☀️'
    },
    {
      id: 3,
      name: 'Ocean Cleanup Initiative',
      location: 'Pacific Ocean',
      coordinates: { lat: 35.6762, lng: -120.6109 },
      type: 'Ocean Conservation',
      co2Offset: 12300,
      status: 'Active',
      participants: 89,
      icon: '🌊'
    },
    {
      id: 4,
      name: 'Wind Energy Project',
      location: 'Netherlands',
      coordinates: { lat: 52.1326, lng: 5.2913 },
      type: 'Renewable Energy',
      co2Offset: 9800,
      status: 'Active',
      participants: 198,
      icon: '💨'
    },
    {
      id: 5,
      name: 'Mangrove Restoration',
      location: 'Philippines',
      coordinates: { lat: 12.8797, lng: 121.7740 },
      type: 'Ecosystem Restoration',
      co2Offset: 6540,
      status: 'Active',
      participants: 145,
      icon: '🌿'
    }
  ];

  useEffect(() => {
    setProjects(mockProjects);
  }, []);

  return (
    <motion.div 
      className="impact-map"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
    >
      <div className="map-header">
        <h1>🗺️ Global Impact Map</h1>
        <p>Visualize environmental projects and their real-time impact worldwide</p>
      </div>

      <div className="map-stats">
        <div className="stat-card">
          <Globe size={32} />
          <h3>{projects.length}</h3>
          <p>Active Projects</p>
        </div>
        <div className="stat-card">
          <TrendingUp size={32} />
          <h3>{projects.reduce((sum, p) => sum + p.co2Offset, 0).toLocaleString()}</h3>
          <p>Total CO₂ Offset (tons)</p>
        </div>
        <div className="stat-card">
          <Users size={32} />
          <h3>{projects.reduce((sum, p) => sum + p.participants, 0).toLocaleString()}</h3>
          <p>Total Participants</p>
        </div>
      </div>

      <div className="map-container">
        <div className="world-map">
          <h3>🌍 Interactive World Map</h3>
          <p>Click on project markers to view details</p>
          
          {/* Simplified world map representation */}
          <div className="map-visualization">
            <svg viewBox="0 0 800 400" className="world-svg">
              {/* Simplified world continents */}
              <path d="M100,150 Q200,100 300,150 Q400,200 500,150 Q600,100 700,150 L700,300 Q600,350 500,300 Q400,350 300,300 Q200,350 100,300 Z" 
                    fill="#4caf50" opacity="0.3" />
              
              {/* Project markers */}
              {projects.map((project, index) => (
                <g key={project.id}>
                  <circle
                    cx={150 + (index * 120)}
                    cy={200 + (Math.sin(index) * 50)}
                    r="12"
                    fill="#ff6b6b"
                    className="project-marker"
                    onClick={() => setSelectedProject(project)}
                    style={{ cursor: 'pointer' }}
                  />
                  <text
                    x={150 + (index * 120)}
                    y={200 + (Math.sin(index) * 50) + 5}
                    textAnchor="middle"
                    fontSize="16"
                    onClick={() => setSelectedProject(project)}
                    style={{ cursor: 'pointer' }}
                  >
                    {project.icon}
                  </text>
                </g>
              ))}
            </svg>
          </div>
        </div>

        <div className="project-details">
          {selectedProject ? (
            <motion.div 
              className="project-card"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.3 }}
            >
              <div className="project-header">
                <span className="project-icon">{selectedProject.icon}</span>
                <h3>{selectedProject.name}</h3>
              </div>
              
              <div className="project-info">
                <div className="info-item">
                  <MapPin size={16} />
                  <span>{selectedProject.location}</span>
                </div>
                <div className="info-item">
                  <span className="label">Type:</span>
                  <span>{selectedProject.type}</span>
                </div>
                <div className="info-item">
                  <span className="label">Status:</span>
                  <span className={`status ${selectedProject.status.toLowerCase()}`}>
                    {selectedProject.status}
                  </span>
                </div>
              </div>

              <div className="project-metrics">
                <div className="metric">
                  <h4>{selectedProject.co2Offset.toLocaleString()}</h4>
                  <p>Tons CO₂ Offset</p>
                </div>
                <div className="metric">
                  <h4>{selectedProject.participants}</h4>
                  <p>Participants</p>
                </div>
              </div>

              <button className="support-btn">
                🌱 Support This Project
              </button>
            </motion.div>
          ) : (
            <div className="no-selection">
              <Globe size={64} />
              <h3>Select a Project</h3>
              <p>Click on any marker on the map to view project details and impact metrics</p>
            </div>
          )}
        </div>
      </div>

      <div className="projects-list">
        <h3>📋 All Active Projects</h3>
        <div className="projects-grid">
          {projects.map((project, index) => (
            <motion.div 
              key={project.id}
              className={`project-item ${selectedProject?.id === project.id ? 'selected' : ''}`}
              onClick={() => setSelectedProject(project)}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ scale: 1.02 }}
            >
              <div className="project-icon">{project.icon}</div>
              <div className="project-content">
                <h4>{project.name}</h4>
                <p>{project.location}</p>
                <div className="project-stats">
                  <span>{project.co2Offset.toLocaleString()} tons CO₂</span>
                  <span>{project.participants} participants</span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </motion.div>
  );
};

export default ImpactMap;
