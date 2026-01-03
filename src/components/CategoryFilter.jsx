import React, { useState } from 'react';
import './CategoryFilter.css';

const categories = [
    "Sneakers", "Apparel", "Luxury", "Streetwear", "Accessories", "Collectibles", "Under Retail", "New Releases"
];

const CategoryFilter = () => {
    const [active, setActive] = useState("Sneakers");

    return (
        <div className="category-filter-container container">
            <div className="category-scroll">
                {categories.map((cat) => (
                    <button
                        key={cat}
                        className={`category-tab ${active === cat ? 'active' : ''}`}
                        onClick={() => setActive(cat)}
                    >
                        {cat}
                    </button>
                ))}
            </div>
        </div>
    );
};

export default CategoryFilter;
