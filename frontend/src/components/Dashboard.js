import React from 'react';
import { motion } from 'framer-motion';
import { TrendingUp, Award, Leaf, Globe } from 'lucide-react';

const Dashboard = ({ userStats, globalStats, userAddress }) => {
  const achievements = [
    { name: 'First Purchase', icon: '🎯', unlocked: userStats.creditsOwned > 0 },
    { name: 'Eco Warrior', icon: '⚡', unlocked: userStats.ecoScore > 100 },
    { name: 'Carbon Neutral', icon: '🌱', unlocked: userStats.co2Offset > 50 },
    { name: 'Community Leader', icon: '👑', unlocked: userStats.ecoScore > 500 }
  ];

  return (
    <motion.div 
      className="dashboard"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
    >
      <div className="dashboard-header">
        <h1>🌱 Your EcoChain Dashboard</h1>
        <p>Track your environmental impact and earn rewards</p>
      </div>

      <div className="dashboard-stats">
        <motion.div 
          className="user-stat-card"
          whileHover={{ scale: 1.05 }}
          transition={{ type: "spring", stiffness: 300 }}
        >
          <Leaf className="stat-icon" size={32} />
          <h3>{userStats.creditsOwned}</h3>
          <p>Carbon Credits Owned</p>
        </motion.div>

        <motion.div 
          className="user-stat-card"
          whileHover={{ scale: 1.05 }}
          transition={{ type: "spring", stiffness: 300 }}
        >
          <Globe className="stat-icon" size={32} />
          <h3>{userStats.co2Offset}</h3>
          <p>Tons CO₂ Offset</p>
        </motion.div>

        <motion.div 
          className="user-stat-card"
          whileHover={{ scale: 1.05 }}
          transition={{ type: "spring", stiffness: 300 }}
        >
          <Award className="stat-icon" size={32} />
          <h3>{userStats.ecoScore}</h3>
          <p>Eco Score</p>
        </motion.div>

        <motion.div 
          className="user-stat-card"
          whileHover={{ scale: 1.05 }}
          transition={{ type: "spring", stiffness: 300 }}
        >
          <TrendingUp className="stat-icon" size={32} />
          <h3>#{Math.floor(Math.random() * 100) + 1}</h3>
          <p>Global Rank</p>
        </motion.div>
      </div>

      <div className="achievements-section">
        <h2>🏆 Achievements</h2>
        <div className="achievements-grid">
          {achievements.map((achievement, index) => (
            <motion.div 
              key={index}
              className={`achievement-card ${achievement.unlocked ? 'unlocked' : 'locked'}`}
              whileHover={{ scale: 1.05 }}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.1 }}
            >
              <div className="achievement-icon">{achievement.icon}</div>
              <h4>{achievement.name}</h4>
              <div className={`achievement-status ${achievement.unlocked ? 'unlocked' : 'locked'}`}>
                {achievement.unlocked ? '✅ Unlocked' : '🔒 Locked'}
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      <div className="recent-activity">
        <h2>📊 Recent Activity</h2>
        <div className="activity-list">
          <div className="activity-item">
            <div className="activity-icon">🌳</div>
            <div className="activity-content">
              <h4>Purchased 5 Carbon Credits</h4>
              <p>Forest Conservation Project - Brazil</p>
              <span className="activity-time">2 hours ago</span>
            </div>
          </div>
          <div className="activity-item">
            <div className="activity-icon">⚡</div>
            <div className="activity-content">
              <h4>Earned 50 Eco Points</h4>
              <p>Completed carbon footprint assessment</p>
              <span className="activity-time">1 day ago</span>
            </div>
          </div>
          <div className="activity-item">
            <div className="activity-icon">🏆</div>
            <div className="activity-content">
              <h4>Achievement Unlocked: Eco Warrior</h4>
              <p>Reached 100+ eco score milestone</p>
              <span className="activity-time">3 days ago</span>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default Dashboard;
