import React, { useState } from 'react';
import { Wallet, Shield, Zap } from 'lucide-react';
import { useToast } from './ToastProvider';

const WalletConnect = ({ onConnect }) => {
  const [connecting, setConnecting] = useState(false);
  const { addToast } = useToast();

  const handleConnect = async () => {
    setConnecting(true);
    
    try {
      // Simulate wallet connection
      // In a real implementation, this would integrate with Pera Wallet, Defly, etc.
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      // Generate a mock Algorand address for demo
      const mockAddress = 'ABCD1234EFGH5678IJKL9012MNOP3456QRST7890UVWX1234YZAB5678CDEF';
      
      onConnect(mockAddress);
      addToast({ type: 'success', message: 'Wallet connected successfully' });
    } catch (error) {
      console.error('Wallet connection failed:', error);
      addToast({ type: 'error', message: 'Wallet connection failed' });
    } finally {
      setConnecting(false);
    }
  };

  return (
    <div className="wallet-connect">
      <div className="connect-features">
        <div className="feature">
          <Shield className="feature-icon" />
          <h3>Secure</h3>
          <p>Your wallet stays in your control</p>
        </div>
        <div className="feature">
          <Zap className="feature-icon" />
          <h3>Fast</h3>
          <p>Instant transactions on Algorand</p>
        </div>
        <div className="feature">
          <Wallet className="feature-icon" />
          <h3>Easy</h3>
          <p>Connect with one click</p>
        </div>
      </div>
      
      <button 
        onClick={handleConnect} 
        className="connect-btn"
        disabled={connecting}
      >
        {connecting ? (
          <>
            <div className="spinner"></div>
            Connecting...
          </>
        ) : (
          <>
            <Wallet size={20} />
            Connect Wallet
          </>
        )}
      </button>
      
      <p className="connect-note">
        Connect your Algorand wallet to start trading carbon credits
      </p>
    </div>
  );
};

export default WalletConnect;
