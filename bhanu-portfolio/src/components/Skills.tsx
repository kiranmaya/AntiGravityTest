'use client';

import { motion } from 'framer-motion';
import { profileData } from '@/app/data/profile';

export default function Skills() {
    return (
        <section id="skills" className="section-padding bg-secondary/30">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5 }}
                >
                    <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center text-foreground">
                        Technical <span className="text-gradient">Skills</span>
                    </h2>

                    <div className="flex flex-wrap justify-center gap-4">
                        {profileData.skills.map((skill, index) => (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, scale: 0.9 }}
                                whileInView={{ opacity: 1, scale: 1 }}
                                viewport={{ once: true }}
                                transition={{ delay: index * 0.05 }}
                                whileHover={{ scale: 1.05 }}
                                className="glass-panel px-6 py-3 rounded-full text-sm md:text-base font-medium text-muted-foreground hover:text-foreground hover:border-blue-500/50 transition-all cursor-default"
                            >
                                {skill}
                            </motion.div>
                        ))}
                    </div>
                </motion.div>
            </div>
        </section>
    );
}
