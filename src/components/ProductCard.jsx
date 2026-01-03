import React from 'react';
import { Heart } from 'lucide-react';
import './ProductCard.css';

const ProductCard = ({ image, title, price, originalPrice, badge }) => {
    return (
        <div className="product-card">
            <div className="product-image-container">
                {badge && (
                    <span className={`product-badge badge-${badge.type}`}>{badge.text}</span>
                )}
                <button className="wishlist-btn">
                    <Heart size={20} />
                </button>
                <img src={image} alt={title} className="product-image" />
            </div>
            <div className="product-details">
                <h3 className="product-title">{title}</h3>
                <div className="product-price">
                    <span className="current-price">₹{price.toLocaleString('en-IN')}</span>
                    {originalPrice && (
                        <span className="original-price">₹{originalPrice.toLocaleString('en-IN')}</span>
                    )}
                </div>
            </div>
        </div>
    );
};

export default ProductCard;
