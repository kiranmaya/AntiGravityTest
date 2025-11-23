'use client';

import { Linkedin, Mail } from 'lucide-react';
import { profileData } from '@/app/data/profile';

export default function Footer() {
    return (
        <footer id="contact" className="bg-secondary/30 border-t border-border pt-16 pb-8">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex flex-col items-center text-center">
                    <h2 className="text-3xl font-bold mb-6 text-foreground">
                        Let's <span className="text-gradient">Connect</span>
                    </h2>
                    <p className="text-muted-foreground max-w-2xl mb-8">
                        I'm always open to discussing cloud innovation, technical mentorship, or potential collaborations.
                    </p>

                    <div className="flex gap-6 mb-12">
                        <a
                            href={profileData.social.linkedin}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="p-3 rounded-full bg-background hover:bg-blue-600 hover:text-white transition-all text-muted-foreground shadow-sm"
                        >
                            <Linkedin size={24} />
                        </a>
                        <a
                            href={profileData.social.email}
                            className="p-3 rounded-full bg-background hover:bg-purple-600 hover:text-white transition-all text-muted-foreground shadow-sm"
                        >
                            <Mail size={24} />
                        </a>
                    </div>

                    <div className="w-full h-px bg-gradient-to-r from-transparent via-border to-transparent mb-8" />

                    <p className="text-muted-foreground text-sm">
                        © {new Date().getFullYear()} {profileData.name}. All rights reserved.
                    </p>
                </div>
            </div>
        </footer>
    );
}
