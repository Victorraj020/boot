import React from 'react';
import './Hero.css';

const Hero = () => {
    return (
        <div className="hero-section">
            <div className="hero-background-grid"></div>

            <div className="container hero-content">
                <h1 className="hero-title font-serif">
                    Hottest Drip From Around The World. <br />
                    Refreshed Daily.
                </h1>

                <div className="hero-carousel">
                    <div className="carousel-item left">
                        <img src="/assets/sneaker2.png" alt="Sneaker" />
                    </div>
                    <div className="carousel-item center">
                        <img src="/assets/sneaker1.png" alt="Featured Sneaker" />

                    </div>
                    <div className="carousel-item right">
                        <img src="/assets/sneaker3.png" alt="Sneaker" />
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Hero;
