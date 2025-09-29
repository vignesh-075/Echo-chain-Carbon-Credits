import React from 'react';

const Footer = () => {
  const year = new Date().getFullYear();
  return (
    <footer className="site-footer">
      <div className="footer-content">
        <div className="footer-brand">
          <strong>EcoChain</strong> • Decentralized Carbon Credits on Algorand
        </div>
        <div className="footer-links">
          <a href="https://developer.algorand.org/" target="_blank" rel="noreferrer">Algorand Devs</a>
          <a href="/docs/ENVIRONMENT.md" target="_blank" rel="noreferrer">Environment Setup</a>
          <a href="https://ipfs.tech/" target="_blank" rel="noreferrer">IPFS</a>
        </div>
        <div className="footer-copy">© {year} EcoChain Team • MIT License</div>
      </div>
    </footer>
  );
};

export default Footer;
