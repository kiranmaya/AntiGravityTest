'use client';

import { motion } from 'framer-motion';
import { Briefcase, MapPin, Calendar } from 'lucide-react';
import { profileData } from '@/app/data/profile';

export default function Experience() {
    return (
        <section id="experience" className="section-padding bg-background">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5 }}
                >
                    <h2 className="text-3xl md:text-4xl font-bold mb-16 text-center text-foreground">
                        Professional <span className="text-gradient">Experience</span>
                    </h2>

                    <div className="relative border-l border-border ml-4 md:ml-12 space-y-12">
                        {profileData.experience.map((job, index) => (
                            <div key={index} className="relative pl-8 md:pl-12">
                                {/* Timeline Dot */}
                                <div className="absolute -left-[5px] top-2 w-3 h-3 rounded-full bg-blue-500 shadow-[0_0_10px_rgba(59,130,246,0.5)]" />

                                <div className="glass-panel p-6 md:p-8 rounded-2xl hover:bg-secondary/50 transition-colors">
                                    <div className="flex flex-col md:flex-row md:items-center justify-between mb-4 gap-2">
                                        <div>
                                            <h3 className="text-xl font-bold text-foreground">{job.role}</h3>
                                            <div className="text-blue-600 dark:text-blue-400 font-medium flex items-center gap-2 mt-1">
                                                <Briefcase size={16} />
                                                {job.company}
                                            </div>
                                        </div>
                                        <div className="flex flex-col md:items-end text-sm text-muted-foreground gap-1">
                                            <div className="flex items-center gap-2">
                                                <Calendar size={14} />
                                                {job.duration}
                                            </div>
                                            <div className="flex items-center gap-2">
                                                <MapPin size={14} />
                                                {job.location}
                                            </div>
                                        </div>
                                    </div>

                                    {job.description.length > 0 && (
                                        <ul className="space-y-2 mt-4 text-muted-foreground list-disc list-inside">
                                            {job.description.map((desc, i) => (
                                                <li key={i} className="leading-relaxed text-sm md:text-base pl-2 -indent-2">
                                                    <span className="inline-block w-2 h-2 bg-gray-400 dark:bg-gray-600 rounded-full mr-2 align-middle" />
                                                    {desc}
                                                </li>
                                            ))}
                                        </ul>
                                    )}
                                </div>
                            </div>
                        ))}
                    </div>
                </motion.div>
            </div>
        </section>
    );
}
