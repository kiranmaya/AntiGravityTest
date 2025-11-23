'use client';

import { motion } from 'framer-motion';
import { profileData } from '@/app/data/profile';
import Image from 'next/image';

export default function About() {
    return (
        <section id="about" className="section-padding relative bg-secondary/30">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5 }}
                >
                    <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center text-foreground">
                        About <span className="text-gradient">Me</span>
                    </h2>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
                        <div className="space-y-6 text-muted-foreground leading-relaxed text-lg">
                            {profileData.about.map((paragraph, index) => (
                                <p key={index}>{paragraph}</p>
                            ))}
                        </div>

                        <div className="relative group">
                            <div className="aspect-square rounded-2xl overflow-hidden glass-panel p-2 relative z-10 transition-transform duration-500 group-hover:scale-[1.02]">
                                <div className="relative w-full h-full rounded-xl overflow-hidden">
                                    <Image
                                        src="/Images/profilePic.jpeg"
                                        alt={profileData.name}
                                        fill
                                        className="object-cover"
                                        priority
                                    />
                                </div>
                            </div>
                            {/* Decorative elements */}
                            <div className="absolute -top-4 -right-4 w-24 h-24 bg-blue-400/20 dark:bg-blue-500/20 rounded-full blur-2xl group-hover:bg-blue-400/30 transition-colors duration-500" />
                            <div className="absolute -bottom-4 -left-4 w-32 h-32 bg-purple-400/20 dark:bg-purple-500/20 rounded-full blur-2xl group-hover:bg-purple-400/30 transition-colors duration-500" />
                        </div>
                    </div>
                </motion.div>
            </div>
        </section>
    );
}
