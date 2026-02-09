import React from 'react';
import { motion } from 'framer-motion';

const Platform = () => {
    const cardVariants = {
        hidden: { opacity: 0, y: 30 },
        visible: { opacity: 1, y: 0 }
    };

    return (
        <section className="platform" id="platform">
            <div className="section-head">
                <p className="eyebrow">Platform Fusion</p>
                <h2>One campus, one industry, one digital experience.</h2>
                <p>
                    The GUVI learning cloud hosts the tech stack, HCL injects real
                    projects, and KEC ensures the academic backbone stays strong.
                </p>
            </div>
            <div className="platform-grid">
                {['HCL Industry Studio', 'KEC Campus Pulse', 'GUVI AI Platform'].map((title, index) => (
                    <motion.article
                        key={index}
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true, margin: "-50px" }}
                        transition={{ duration: 0.5, delay: index * 0.1 }}
                        variants={cardVariants}
                    >
                        <h3>{title}</h3>
                        <p>
                            {index === 0 && "Co-created problem statements, mentorship sprints, and exposure to production-grade workflows in enterprise tech."}
                            {index === 1 && "Curriculum alignment, faculty enablement, and peer learning cohorts powered by campus clubs and innovation cells."}
                            {index === 2 && "Personalised roadmaps, multi-language support, live coding environments, and continuous skill analytics."}
                        </p>
                    </motion.article>
                ))}
            </div>
        </section>
    );
};

export default Platform;
