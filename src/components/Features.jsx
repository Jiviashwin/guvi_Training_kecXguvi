import React from 'react';
import { motion } from 'framer-motion';

const Features = () => {
    const features = [
        { title: 'AI Skill Match', desc: 'Adaptive assessment maps students to the right track, then updates the roadmap as they master each milestone.' },
        { title: 'Vernacular Learning', desc: 'Learn in English, தமிழ், हिंदी, or বাংলা with built-in mentorship support for inclusive upskilling.' },
        { title: 'Hands-on Labs', desc: 'Cloud sandboxes, browser IDEs, and real-time code reviews keep practice continuous and measurable.' },
        { title: 'Career Playbooks', desc: 'Resume builders, mock interviews, and portfolio showcases prepare learners for placement drives and off-campus roles.' },
        { title: 'Placement Analytics', desc: 'Dashboards track attendance, skill gaps, and readiness scores so faculty and mentors can intervene early.' },
        { title: 'Community Mentors', desc: 'Alumni, industry experts, and HCL leaders host live sessions and mentor student cohorts.' }
    ];

    return (
        <section className="features" id="features">
            <div className="section-head">
                <p className="eyebrow">GUVI Highlights</p>
                <h2>Why GUVI is the heartbeat of this ecosystem.</h2>
            </div>
            <div className="features-grid">
                {features.map((feature, index) => (
                    <motion.div
                        className="feature"
                        key={index}
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5, delay: index * 0.1 }}
                    >
                        <h3>{feature.title}</h3>
                        <p>{feature.desc}</p>
                    </motion.div>
                ))}
            </div>
        </section>
    );
};

export default Features;
