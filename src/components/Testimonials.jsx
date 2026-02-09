import React from 'react';
import { motion } from 'framer-motion';

const Testimonials = () => {
    const testimonials = [
        { quote: "“GUVI labs made our weekly assignments feel like industry sprints. The HCL mentors pushed us to document and deliver like professionals.”", author: "Student, KEC" },
        { quote: "“The platform analytics helped us spot learners who needed extra support. That data kept the cohort on track.”", author: "Faculty Lead" },
        { quote: "“We saw stronger project depth and better collaboration once the campus adopted the GUVI workflow.”", author: "HCL Mentor" }
    ];

    return (
        <section className="testimonials" id="stories">
            <div className="section-head">
                <p className="eyebrow">Voices</p>
                <h2>Learning that feels connected to the real world.</h2>
            </div>
            <div className="testimonial-grid">
                {testimonials.map((t, index) => (
                    <motion.article
                        key={index}
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5, delay: index * 0.1 }}
                    >
                        <p>{t.quote}</p>
                        <h4>{t.author}</h4>
                    </motion.article>
                ))}
            </div>
        </section>
    );
};

export default Testimonials;
