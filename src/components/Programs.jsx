import React from 'react';
import { motion } from 'framer-motion';

const Programs = () => {
    const programs = [
        { title: 'Foundation: Tech DNA', desc: 'Core programming, data structures, and logic building taught through guided GUVI labs and peer cohorts.', tag: 'Year 1-2' },
        { title: 'Specialization: Industry Tracks', desc: 'Choose cloud, full-stack, data, AI, cybersecurity, or DevOps with HCL-backed case studies and projects.', tag: 'Year 2-3' },
        { title: 'Launchpad: Placement Ready', desc: 'Mock interviews, aptitude sprints, and hiring challenges supported by GUVI mentors and KEC placement teams.', tag: 'Year 3-4' }
    ];

    return (
        <section className="programs" id="programs">
            <div className="section-head">
                <p className="eyebrow">Signature Programs</p>
                <h2>From first year to final placement.</h2>
            </div>
            <div className="program-grid">
                {programs.map((program, index) => (
                    <motion.div
                        className="program-card"
                        key={index}
                        initial={{ opacity: 0, scale: 0.95 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5, delay: index * 0.15 }}
                    >
                        <h3>{program.title}</h3>
                        <p>{program.desc}</p>
                        <span className="tag">{program.tag}</span>
                    </motion.div>
                ))}
            </div>
        </section>
    );
};

export default Programs;
