import React from 'react';
import './BrandsMarquee.css';

const brands = [
    "Nike", "Adidas", "Supreme", "Yeezy", "New Balance", "Essentials", "Fear of God", "Palace", "Off-White", "Travis Scott"
];

const BrandsMarquee = () => {
    return (
        <div className="brands-marquee-section">
            <h3 className="brands-title text-sm">TRUSTED BY HYPEBEASTS WORLDWIDE</h3>
            <div className="brands-marquee-container">
                <div className="brands-track">
                    {/* Double the list for infinite scroll */}
                    {[...brands, ...brands, ...brands].map((brand, index) => (
                        <span key={index} className="brand-item font-serif">{brand}</span>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default BrandsMarquee;
