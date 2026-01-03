import React from 'react';
import { Instagram, Twitter, Facebook, Mail } from 'lucide-react';
import './Footer.css';

const Footer = () => {
    return (
        <footer className="footer">
            <div className="container footer-content">
                <div className="footer-col">
                    <h3 className="footer-logo">CULTURE CIRCLE</h3>
                    <p className="footer-text">The largest sneaker & streetwear marketplace in India.</p>
                    <div className="social-links">
                        <a href="#"><Instagram size={20} /></a>
                        <a href="#"><Twitter size={20} /></a>
                        <a href="#"><Facebook size={20} /></a>
                        <a href="#"><Mail size={20} /></a>
                    </div>
                </div>

                <div className="footer-col">
                    <h4>Shop</h4>
                    <ul>
                        <li><a href="#">Sneakers</a></li>
                        <li><a href="#">Apparel</a></li>
                        <li><a href="#">Luxury</a></li>
                        <li><a href="#">Accessories</a></li>
                    </ul>
                </div>

                <div className="footer-col">
                    <h4>Support</h4>
                    <ul>
                        <li><a href="#">Contact Us</a></li>
                        <li><a href="#">FAQs</a></li>
                        <li><a href="#">Authenticity</a></li>
                        <li><a href="#">Assurance</a></li>
                    </ul>
                </div>

                <div className="footer-col">
                    <h4>Legal</h4>
                    <ul>
                        <li><a href="#">Terms of Service</a></li>
                        <li><a href="#">Privacy Policy</a></li>
                        <li><a href="#">Shipping Policy</a></li>
                        <li><a href="#">Refund Policy</a></li>
                    </ul>
                </div>
            </div>
            <div className="footer-bottom">
                <div className="container">
                    <p>© 2024 Culture Circle. All rights reserved.</p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
