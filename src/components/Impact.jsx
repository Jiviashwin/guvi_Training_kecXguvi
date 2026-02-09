import React from 'react';
import { motion } from 'framer-motion';

const Impact = () => {
    return (
        <section className="impact" id="impact">
            <motion.div
                className="impact-card"
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
            >
                <div className="section-head">
                    <p className="eyebrow">Outcome Focused</p>
                    <h2>Impact that students and faculty can measure.</h2>
                </div>
                <div className="impact-grid">
                    {[
                        { val: '92%', desc: 'Students show higher placement readiness scores' },
                        { val: '4x', desc: 'Increase in project submissions per semester' },
                        { val: '50+', desc: 'Live sessions from HCL experts every term' },
                        { val: '10+', desc: 'GUVI mentors embedded with KEC clubs' }
                    ].map((item, index) => (
                        <div key={index}>
                            <h3>{item.val}</h3>
                            <p>{item.desc}</p>
                        </div>
                    ))}
                </div>
            </motion.div>
        </section>
    );
};

export default Impact;
