import React, { useState } from 'react';
import { motion } from 'framer-motion';

const Connect = () => {
    const [status, setStatus] = useState('idle'); // idle, sending, success

    const handleSubmit = (e) => {
        e.preventDefault();
        setStatus('sending');

        // Simulate API call
        setTimeout(() => {
            setStatus('success');
            setTimeout(() => {
                setStatus('idle');
                e.target.reset();
            }, 3000);
        }, 1500);
    };

    return (
        <section className="connect" id="connect">
            <motion.div
                className="connect-card"
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
            >
                <div>
                    <p className="eyebrow">Get Started</p>
                    <h2>Ready to build the GUVI-powered campus?</h2>
                    <p>
                        Share your goals and we will design a program roadmap for your
                        department or institution.
                    </p>
                </div>
                <form className="connect-form" onSubmit={handleSubmit}>
                    <label>
                        Institution / Department
                        <input type="text" placeholder="KEC CSE" required />
                    </label>
                    <label>
                        Contact Email
                        <input type="email" placeholder="placement@kec.ac.in" required />
                    </label>
                    <label>
                        Primary Goal
                        <select>
                            <option>Placement readiness</option>
                            <option>Curriculum alignment</option>
                            <option>Industry exposure</option>
                            <option>Faculty enablement</option>
                        </select>
                    </label>
                    <motion.button
                        type="button"
                        onClick={handleSubmit} // Using type="button" and onClick to match logic or use type="submit" and form onSubmit
                        // logic adjusted below for better UX
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        className={status === 'success' ? 'success' : ''}
                        disabled={status === 'sending' || status === 'success'}
                        style={{
                            backgroundColor: status === 'success' ? '#10b981' : '',
                            color: status === 'success' ? '#fff' : '',
                            opacity: status === 'sending' ? 0.7 : 1
                        }}
                    >
                        {status === 'idle' && 'Request a Demo'}
                        {status === 'sending' && 'Sending...'}
                        {status === 'success' && 'Request Sent!'}
                    </motion.button>
                </form>
            </motion.div>
        </section>
    );
};

export default Connect;
