import React from 'react';

const Skeleton = ({ className = '', style }) => (
  <div className={`skeleton ${className}`} style={style} />
);

export const CardSkeleton = () => (
  <div className="credit-card">
    <div className="credit-header">
      <div className="skeleton circle" style={{ width: 32, height: 32 }} />
      <div className="skeleton" style={{ width: 90, height: 18, borderRadius: 6 }} />
    </div>
    <div className="skeleton" style={{ width: '70%', height: 20, borderRadius: 8, margin: '8px 0' }} />
    <div className="skeleton" style={{ width: '100%', height: 48, borderRadius: 8, margin: '8px 0' }} />

    <div className="credit-details">
      <div className="skeleton" style={{ width: 120, height: 16, borderRadius: 6 }} />
      <div className="skeleton" style={{ width: 140, height: 16, borderRadius: 6 }} />
    </div>

    <div className="credit-metrics">
      <div className="skeleton" style={{ width: '100%', height: 52, borderRadius: 8 }} />
      <div className="skeleton" style={{ width: '100%', height: 52, borderRadius: 8 }} />
      <div className="skeleton" style={{ width: '100%', height: 52, borderRadius: 8 }} />
    </div>

    <div className="skeleton" style={{ width: '100%', height: 40, borderRadius: 8, marginTop: 8 }} />
  </div>
);

export default Skeleton;
