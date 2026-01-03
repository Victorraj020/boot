import React from 'react';
import './LuxurySection.css';

const LuxurySection = () => {
    return (
        <div className="luxury-section">
            <div className="container luxury-content">
                <div className="luxury-text">
                    <span className="luxury-badge">CONCIERGE</span>
                    <h2 className="luxury-title font-serif">Sourcing The Impossible.</h2>
                    <p className="luxury-desc">Access exclusive, unreleased, and hard-to-find pieces through our private client service.</p>
                    <button className="btn btn-outline luxury-btn">Enquire Now</button>
                </div>
                <div className="luxury-visual">
                    <div className="luxury-card">
                        <img src="/assets/grid_jordan.png" alt="Luxury Item" style={{ filter: 'invert(1)' }} />
                    </div>
                </div>
            </div>
        </div>
    );
};

export default LuxurySection;
