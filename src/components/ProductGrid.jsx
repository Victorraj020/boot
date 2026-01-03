import React from 'react';
import ProductCard from './ProductCard';
import './ProductGrid.css';

// Mock Data
const products = [
    { id: 1, title: 'Air Jordan 1 Low', price: 12999, originalPrice: 15999, img: '/assets/grid_jordan.png', badge: { text: 'Trending', type: 'trending' } },
    { id: 2, title: 'Nike Dunk Low Panda', price: 9499, originalPrice: 11999, img: '/assets/grid_dunk.png', badge: { text: '-20%', type: 'sale' } },
    { id: 3, title: 'Yeezy Slide Onyx', price: 14999, originalPrice: 18999, img: '/assets/grid_slide.png' },
    { id: 4, title: 'New Balance 550', price: 11999, originalPrice: 14999, img: '/assets/grid_jordan.png', badge: { text: 'New', type: 'new' } },
    { id: 5, title: 'Adidas Samba OG', price: 8999, originalPrice: 10999, img: '/assets/grid_dunk.png' },
    { id: 6, title: 'Travis Scott x Jordan', price: 89999, originalPrice: 120000, img: '/assets/grid_jordan.png', badge: { text: 'Grail', type: 'trending' } },
    { id: 7, title: 'Nike SB Dunk', price: 13499, originalPrice: 16999, img: '/assets/grid_dunk.png' },
    { id: 8, title: 'Air Force 1 White', price: 7499, originalPrice: 8999, img: '/assets/grid_slide.png', badge: { text: 'Classic', type: 'new' } },
    { id: 9, title: 'Yeezy 350 V2', price: 22999, originalPrice: 28999, img: '/assets/grid_jordan.png' },
    { id: 10, title: 'Essentials Hoodie', price: 10999, originalPrice: 13999, img: '/assets/grid_dunk.png', badge: { text: 'Hot', type: 'sale' } },
];

const ProductGrid = ({ title }) => {
    return (
        <div className="product-section container">
            <div className="section-header">
                <h2 className="section-title">{title}</h2>
                <button className="view-all-btn">View All</button>
            </div>

            <div className="product-grid">
                {products.map(product => (
                    <ProductCard
                        key={product.id}
                        title={product.title}
                        price={product.price}
                        originalPrice={product.originalPrice}
                        image={product.img}
                        badge={product.badge}
                    />
                ))}
            </div>
        </div>
    );
};

export default ProductGrid;
