import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Trophy, Medal, Award, TrendingUp, Users } from 'lucide-react';

const Leaderboard = ({ userStats }) => {
  const [leaderboardData, setLeaderboardData] = useState([]);
  const [activeTab, setActiveTab] = useState('ecoScore');
  const [userRank, setUserRank] = useState(null);

  // Mock leaderboard data
  const mockLeaderboard = {
    ecoScore: [
      { rank: 1, address: 'ALICE123...WXYZ', name: 'EcoWarrior Alice', score: 2450, badge: '👑' },
      { rank: 2, address: 'BOB456...ABCD', name: 'GreenBob', score: 2180, badge: '🥈' },
      { rank: 3, address: 'CAROL789...EFGH', name: 'CarbonCarol', score: 1950, badge: '🥉' },
      { rank: 4, address: 'DAVE012...IJKL', name: 'SustainableDave', score: 1720, badge: '🏆' },
      { rank: 5, address: 'EVE345...MNOP', name: 'EcoEve', score: 1580, badge: '⭐' },
      { rank: 6, address: 'FRANK678...QRST', name: 'ForestFrank', score: 1420, badge: '🌟' },
      { rank: 7, address: 'GRACE901...UVWX', name: 'GreenGrace', score: 1280, badge: '✨' },
      { rank: 8, address: 'HENRY234...YZAB', name: 'EcoHenry', score: 1150, badge: '🎖️' },
      { rank: 9, address: 'IVY567...CDEF', name: 'ImpactIvy', score: 1020, badge: '🏅' },
      { rank: 10, address: 'JACK890...GHIJ', name: 'JustJack', score: 890, badge: '🎯' }
    ],
    co2Offset: [
      { rank: 1, address: 'ALICE123...WXYZ', name: 'EcoWarrior Alice', score: 450, badge: '👑' },
      { rank: 2, address: 'CAROL789...EFGH', name: 'CarbonCarol', score: 380, badge: '🥈' },
      { rank: 3, address: 'BOB456...ABCD', name: 'GreenBob', score: 320, badge: '🥉' },
      { rank: 4, address: 'FRANK678...QRST', name: 'ForestFrank', score: 280, badge: '🏆' },
      { rank: 5, address: 'EVE345...MNOP', name: 'EcoEve', score: 250, badge: '⭐' },
      { rank: 6, address: 'DAVE012...IJKL', name: 'SustainableDave', score: 220, badge: '🌟' },
      { rank: 7, address: 'GRACE901...UVWX', name: 'GreenGrace', score: 190, badge: '✨' },
      { rank: 8, address: 'IVY567...CDEF', name: 'ImpactIvy', score: 160, badge: '🎖️' },
      { rank: 9, address: 'HENRY234...YZAB', name: 'EcoHenry', score: 140, badge: '🏅' },
      { rank: 10, address: 'JACK890...GHIJ', name: 'JustJack', score: 120, badge: '🎯' }
    ],
    creditsOwned: [
      { rank: 1, address: 'BOB456...ABCD', name: 'GreenBob', score: 89, badge: '👑' },
      { rank: 2, address: 'ALICE123...WXYZ', name: 'EcoWarrior Alice', score: 76, badge: '🥈' },
      { rank: 3, address: 'DAVE012...IJKL', name: 'SustainableDave', score: 65, badge: '🥉' },
      { rank: 4, address: 'CAROL789...EFGH', name: 'CarbonCarol', score: 58, badge: '🏆' },
      { rank: 5, address: 'FRANK678...QRST', name: 'ForestFrank', score: 52, badge: '⭐' },
      { rank: 6, address: 'EVE345...MNOP', name: 'EcoEve', score: 47, badge: '🌟' },
      { rank: 7, address: 'IVY567...CDEF', name: 'ImpactIvy', score: 41, badge: '✨' },
      { rank: 8, address: 'GRACE901...UVWX', name: 'GreenGrace', score: 38, badge: '🎖️' },
      { rank: 9, address: 'HENRY234...YZAB', name: 'EcoHenry', score: 34, badge: '🏅' },
      { rank: 10, address: 'JACK890...GHIJ', name: 'JustJack', score: 29, badge: '🎯' }
    ]
  };

  useEffect(() => {
    setLeaderboardData(mockLeaderboard[activeTab]);
    
    // Calculate user rank based on their stats
    const userScore = activeTab === 'ecoScore' ? userStats.ecoScore : 
                     activeTab === 'co2Offset' ? userStats.co2Offset : 
                     userStats.creditsOwned;
    
    const rank = mockLeaderboard[activeTab].findIndex(user => userScore > user.score) + 1;
    setUserRank(rank > 0 ? rank : mockLeaderboard[activeTab].length + 1);
  }, [activeTab, userStats]);

  const getTabLabel = (tab) => {
    switch(tab) {
      case 'ecoScore': return 'Eco Score';
      case 'co2Offset': return 'CO₂ Offset';
      case 'creditsOwned': return 'Credits Owned';
      default: return tab;
    }
  };

  const getScoreLabel = (tab) => {
    switch(tab) {
      case 'ecoScore': return 'points';
      case 'co2Offset': return 'tons';
      case 'creditsOwned': return 'credits';
      default: return '';
    }
  };

  return (
    <motion.div 
      className="leaderboard"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
    >
      <div className="leaderboard-header">
        <h1>🏆 Global Leaderboard</h1>
        <p>Compete with eco-warriors worldwide and climb the rankings</p>
      </div>

      <div className="user-rank-card">
        <div className="rank-info">
          <Trophy size={32} />
          <div>
            <h3>Your Current Rank</h3>
            <p>#{userRank} in {getTabLabel(activeTab)}</p>
          </div>
        </div>
        <div className="user-score">
          <h3>
            {activeTab === 'ecoScore' ? userStats.ecoScore : 
             activeTab === 'co2Offset' ? userStats.co2Offset : 
             userStats.creditsOwned}
          </h3>
          <p>{getScoreLabel(activeTab)}</p>
        </div>
      </div>

      <div className="leaderboard-tabs">
        {Object.keys(mockLeaderboard).map(tab => (
          <button
            key={tab}
            className={`tab-btn ${activeTab === tab ? 'active' : ''}`}
            onClick={() => setActiveTab(tab)}
          >
            {getTabLabel(tab)}
          </button>
        ))}
      </div>

      <div className="leaderboard-content">
        <div className="top-three">
          {leaderboardData.slice(0, 3).map((user, index) => (
            <motion.div 
              key={user.rank}
              className={`podium-card rank-${user.rank}`}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.2 }}
              whileHover={{ scale: 1.05 }}
            >
              <div className="podium-rank">
                {user.rank === 1 ? '🥇' : user.rank === 2 ? '🥈' : '🥉'}
              </div>
              <div className="podium-avatar">{user.badge}</div>
              <h4>{user.name}</h4>
              <p className="podium-address">{user.address}</p>
              <div className="podium-score">
                <h3>{user.score.toLocaleString()}</h3>
                <p>{getScoreLabel(activeTab)}</p>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="rankings-list">
          <h3>📊 Complete Rankings</h3>
          <div className="rankings-table">
            <div className="table-header">
              <span>Rank</span>
              <span>User</span>
              <span>Score</span>
              <span>Badge</span>
            </div>
            {leaderboardData.map((user, index) => (
              <motion.div 
                key={user.rank}
                className="table-row"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.05 }}
                whileHover={{ backgroundColor: 'rgba(76, 175, 80, 0.1)' }}
              >
                <span className="rank-number">#{user.rank}</span>
                <div className="user-info">
                  <span className="user-name">{user.name}</span>
                  <span className="user-address">{user.address}</span>
                </div>
                <span className="user-score">
                  {user.score.toLocaleString()} {getScoreLabel(activeTab)}
                </span>
                <span className="user-badge">{user.badge}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      <div className="leaderboard-rewards">
        <h3>🎁 Monthly Rewards</h3>
        <div className="rewards-grid">
          <div className="reward-card">
            <Trophy size={32} />
            <h4>Top 3 Winners</h4>
            <p>Exclusive NFT badges + 100 bonus credits</p>
          </div>
          <div className="reward-card">
            <Medal size={32} />
            <h4>Top 10 Finishers</h4>
            <p>Special recognition + 50 bonus credits</p>
          </div>
          <div className="reward-card">
            <Award size={32} />
            <h4>Most Improved</h4>
            <p>Biggest rank improvement + 25 bonus credits</p>
          </div>
        </div>
      </div>

      <div className="achievement-challenges">
        <h3>🎯 Weekly Challenges</h3>
        <div className="challenges-list">
          <div className="challenge-item">
            <div className="challenge-icon">🌱</div>
            <div className="challenge-content">
              <h4>Offset 10 Tons CO₂</h4>
              <p>Purchase carbon credits worth 10 tons of CO₂ offset</p>
              <div className="challenge-progress">
                <div className="progress-bar">
                  <div className="progress-fill" style={{ width: '60%' }}></div>
                </div>
                <span>6/10 tons</span>
              </div>
            </div>
            <div className="challenge-reward">+200 points</div>
          </div>
          
          <div className="challenge-item">
            <div className="challenge-icon">🏆</div>
            <div className="challenge-content">
              <h4>Climb 5 Ranks</h4>
              <p>Improve your leaderboard position by 5 ranks</p>
              <div className="challenge-progress">
                <div className="progress-bar">
                  <div className="progress-fill" style={{ width: '40%' }}></div>
                </div>
                <span>2/5 ranks</span>
              </div>
            </div>
            <div className="challenge-reward">+150 points</div>
          </div>
          
          <div className="challenge-item">
            <div className="challenge-icon">👥</div>
            <div className="challenge-content">
              <h4>Refer 3 Friends</h4>
              <p>Invite friends to join the EcoChain platform</p>
              <div className="challenge-progress">
                <div className="progress-bar">
                  <div className="progress-fill" style={{ width: '33%' }}></div>
                </div>
                <span>1/3 friends</span>
              </div>
            </div>
            <div className="challenge-reward">+300 points</div>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default Leaderboard;
