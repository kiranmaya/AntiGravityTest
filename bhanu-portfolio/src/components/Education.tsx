'use client';

import { motion } from 'framer-motion';
import { GraduationCap, Award } from 'lucide-react';
import { profileData } from '@/app/data/profile';

export default function Education() {
    return (
        <section className="section-padding bg-background">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                    {/* Education Column */}
                    <motion.div
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5 }}
                    >
                        <h3 className="text-2xl font-bold mb-8 flex items-center gap-3 text-foreground">
                            <GraduationCap className="text-blue-500" />
                            Education
                        </h3>
                        <div className="space-y-6">
                            {profileData.education.map((edu, index) => (
                                <div key={index} className="glass-panel p-6 rounded-xl">
                                    <h4 className="text-lg font-bold text-foreground">{edu.institution}</h4>
                                    <p className="text-blue-600 dark:text-blue-400 text-sm mt-1">{edu.degree}</p>
                                    <p className="text-muted-foreground text-sm mt-2">{edu.duration}</p>
                                    {edu.description && (
                                        <p className="text-muted-foreground text-sm mt-3 leading-relaxed">
                                            {edu.description}
                                        </p>
                                    )}
                                </div>
                            ))}
                        </div>
                    </motion.div>

                    {/* Certifications Column */}
                    <motion.div
                        initial={{ opacity: 0, x: 20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5 }}
                    >
                        <h3 className="text-2xl font-bold mb-8 flex items-center gap-3 text-foreground">
                            <Award className="text-purple-500" />
                            Certifications
                        </h3>
                        <div className="space-y-6">
                            {profileData.certifications.map((cert, index) => (
                                <div key={index} className="glass-panel p-6 rounded-xl flex items-center justify-between group hover:border-purple-500/30 transition-colors">
                                    <div>
                                        <h4 className="text-lg font-bold text-foreground group-hover:text-purple-600 dark:group-hover:text-purple-400 transition-colors">
                                            {cert.name}
                                        </h4>
                                        <p className="text-muted-foreground text-sm mt-1">{cert.issuer}</p>
                                    </div>
                                    <span className="text-sm text-muted-foreground bg-secondary px-3 py-1 rounded-full">
                                        {cert.date}
                                    </span>
                                </div>
                            ))}
                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
}
