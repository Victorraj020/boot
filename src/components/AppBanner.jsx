import React from 'react';
import { Smartphone, Download } from 'lucide-react';
import './AppBanner.css';

const AppBanner = () => {
    return (
        <div className="app-banner-section container">
            <div className="app-banner-content">
                <div className="app-banner-text">
                    <span className="app-badge">DOWNLOAD THE APP</span>
                    <h2 className="app-title font-serif">Cop The Hottest Drops On The Go.</h2>
                    <p className="app-desc">Get notified about restocks, exclusive releases, and personalized recommendations.</p>
                    <div className="app-buttons">
                        <button className="btn btn-primary app-btn">
                            <Download size={18} /> App Store
                        </button>
                        <button className="btn btn-outline app-btn">
                            <Smartphone size={18} /> Play Store
                        </button>
                    </div>
                </div>
                <div className="app-banner-visual">
                    <div className="mockup-circle"></div>
                    <img src="/assets/app_mockup.png" alt="App Mockup" className="app-mockup-img" />
                </div>
            </div>
        </div>
    );
};

export default AppBanner;
