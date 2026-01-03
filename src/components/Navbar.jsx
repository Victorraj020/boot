import React from 'react';
import { Search, ShoppingBag, HelpCircle, User } from 'lucide-react';
import './Navbar.css';

const Navbar = () => {
    return (
        <nav className="navbar">
            <div className="container navbar-content">
                <div className="navbar-left">
                    <a href="/" className="logo">CULTURE CIRCLE</a>
                </div>

                <div className="navbar-center">
                    <div className="search-bar">
                        <Search className="search-icon" size={18} />
                        <input type="text" placeholder="Search for products, brands and more" />
                    </div>
                </div>

                <div className="navbar-right">
                    <div className="nav-item">
                        <span className="country-code">IN</span>
                    </div>
                    <button className="nav-icon">
                        <HelpCircle size={24} />
                    </button>
                    <button className="nav-icon">
                        <User size={24} />
                    </button>
                    <button className="nav-icon cart-icon">
                        <ShoppingBag size={24} />
                        <span className="cart-badge">0</span>
                    </button>
                    <button className="btn btn-primary claim-btn">
                        CLAIM YOUR FREE 999
                    </button>
                </div>
            </div>

            <div className="navbar-bottom">
                <div className="container">
                    <ul className="nav-links">
                        <li><a href="#">INSTANT</a></li>
                        <li><a href="#">WHAT'S NEW</a></li>
                        <li><a href="#">BRANDS</a></li>
                        <li><a href="#">SNEAKERS</a></li>
                        <li><a href="#">APPAREL</a></li>
                        <li><a href="#">ACCESSORIES</a></li>
                        <li><a href="#">SALE</a></li>
                    </ul>
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
