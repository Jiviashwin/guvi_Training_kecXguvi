import React from 'react';
import { motion } from 'framer-motion';

const Header = () => {
    return (
        <motion.header
            className="nav"
            initial={{ y: -100 }}
            animate={{ y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
        >
            <div className="brand">
                <span className="brand-mark">G</span>
                <div>
                    <p className="brand-title">GUVI x HCL x KEC</p>
                    <p className="brand-sub">Career-First Tech Learning</p>
                </div>
            </div>
            <nav className="nav-links">
                <a href="#platform">Platform</a>
                <a href="#features">GUVI Features</a>
                <a href="#programs">Programs</a>
                <a href="#impact">Impact</a>
                <a href="#connect" className="cta-link">Connect</a>
            </nav>
        </motion.header>
    );
};

export default Header;
