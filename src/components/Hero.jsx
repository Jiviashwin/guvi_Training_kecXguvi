import React from 'react';
import { motion } from 'framer-motion';

const Hero = () => {
    const fadeInUp = {
        initial: { opacity: 0, y: 30 },
        animate: { opacity: 1, y: 0 },
        transition: { duration: 0.6 }
    };

    const staggerContainer = {
        animate: {
            transition: {
                staggerChildren: 0.2
            }
        }
    };

    const scrollToSection = (id) => {
        const element = document.querySelector(id);
        if (element) {
            element.scrollIntoView({ behavior: 'smooth' });
        }
    };

    return (
        <section className="hero" id="top">
            <motion.div
                className="hero-copy"
                variants={staggerContainer}
                initial="initial"
                animate="animate"
            >
                <motion.p className="eyebrow" variants={fadeInUp}>Industry + Campus + Platform</motion.p>
                <motion.h1 variants={fadeInUp}>
                    A single learning ecosystem that blends the HCL industry edge, the KEC
                    campus culture, and the GUVI AI-powered platform.
                </motion.h1>
                <motion.p className="lead" variants={fadeInUp}>
                    Build job-ready skills through hands-on labs, vernacular support, and
                    outcome-driven mentorship. Designed for ambitious learners who want
                    to go from campus to career faster.
                </motion.p>
                <motion.div className="hero-actions" variants={fadeInUp}>
                    <button className="primary" onClick={() => scrollToSection('#connect')}>Start the Journey</button>
                    <button className="ghost" onClick={() => scrollToSection('#features')}>See GUVI Highlights</button>
                </motion.div>
                <motion.div className="hero-metrics" variants={staggerContainer}>
                    <motion.div variants={fadeInUp}>
                        <h3>1M+</h3>
                        <p>Learners powered by GUVI</p>
                    </motion.div>
                    <motion.div variants={fadeInUp}>
                        <h3>120+</h3>
                        <p>Industry-aligned tracks</p>
                    </motion.div>
                    <motion.div variants={fadeInUp}>
                        <h3>24/7</h3>
                        <p>Cloud lab access</p>
                    </motion.div>
                </motion.div>
            </motion.div>
            <motion.div
                className="hero-card"
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8, delay: 0.4 }}
            >
                <div className="card">
                    <p className="card-title">GUVI Skill DNA</p>
                    <ul>
                        <li>AI-driven skill mapping</li>
                        <li>Vernacular learning paths</li>
                        <li>Project-first pedagogy</li>
                        <li>Hiring-ready portfolios</li>
                    </ul>
                    <div className="card-footer">
                        <span>Powered by GUVI</span>
                        <span className="pill">Live</span>
                    </div>
                </div>
                <div className="card alt">
                    <p className="card-title">HCL + KEC Alliance</p>
                    <p>
                        Real-world problem statements, campus innovation hubs, and
                        mentorship from practitioners who build at scale.
                    </p>
                    <button className="tiny" onClick={() => scrollToSection('#programs')}>Explore Programs</button>
                </div>
            </motion.div>
        </section>
    );
};

export default Hero;
