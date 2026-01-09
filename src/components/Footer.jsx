import React from 'react';
import { Github, Linkedin, Instagram } from 'lucide-react';
import { PERSONAL_DETAILS } from '../constants';

const Footer = () => {
    return (
        <footer className="py-8 text-center border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 transition-colors duration-300">
            <div className="flex justify-center gap-6 mb-4">
                <a href={PERSONAL_DETAILS.socials.github} target="_blank" rel="noopener noreferrer" className="text-slate-500 hover:text-blue-500 transition">
                    <Github size={20} />
                </a>
                <a href={PERSONAL_DETAILS.socials.linkedin} target="_blank" rel="noopener noreferrer" className="text-slate-500 hover:text-blue-500 transition">
                    <Linkedin size={20} />
                </a>
                <a href={PERSONAL_DETAILS.socials.instagram} target="_blank" rel="noopener noreferrer" className="text-slate-500 hover:text-pink-500 transition">
                    <Instagram size={20} />
                </a>
            </div>
            <p className="text-slate-500 text-sm">
                © {new Date().getFullYear()} {PERSONAL_DETAILS.name}. All rights reserved.
            </p>
            <p className="text-slate-400 text-xs mt-2 font-mono">
                Built with React & Tailwind
            </p>
        </footer>
    );
};

export default Footer;