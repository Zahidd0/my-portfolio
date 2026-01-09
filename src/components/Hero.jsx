import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-scroll';
import { Download } from 'lucide-react';
import { PERSONAL_DETAILS } from '../constants';

// This is the CORRECT way to handle images in React
import profileImg from '../assets/profile.jpg';

const Hero = () => {
    return (
        <section id="home" className="min-h-screen flex items-center justify-center pt-16 px-4">
            <motion.div
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
                className="text-center max-w-4xl"
            >
                {/* Fixed the gradient syntax and the image src */}
                <div className="mb-6 inline-block p-1 rounded-full bg-linear-to-r from-blue-500 to-cyan-400">
                    <img
                        src={profileImg} // Uses the variable from the import above
                        alt="Zahid Amin Ahanger"
                        className="w-32 h-32 rounded-full border-4 border-slate-900 object-cover"
                        onError={(e) => {
                            // This is a backup: if the image fails to load, it shows a placeholder
                            e.target.src = "https://via.placeholder.com/150";
                        }}
                    />
                </div>

                <h2 className="text-xl md:text-2xl font-medium text-blue-500 mb-2">
                    {PERSONAL_DETAILS.tagline}
                </h2>

                <h1 className="text-5xl md:text-7xl font-bold mb-6 tracking-tight text-slate-900 dark:text-white">
                    {PERSONAL_DETAILS.name}
                </h1>

                <p className="text-xl md:text-2xl text-slate-500 dark:text-slate-400 mb-8">
                    {PERSONAL_DETAILS.title}
                </p>

                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                    <Link
                        to="projects"
                        smooth={true}
                        offset={-70}
                        className="px-8 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-medium transition cursor-pointer shadow-lg shadow-blue-500/30"
                    >
                        View Projects
                    </Link>

                    {/* Professional Resume Link Setup */}
                    <a
                        href="/cv.pdf"
                        target="_blank"
                        rel="noopener noreferrer"
                        download="Zahid_Amin_Resume.pdf"
                        className="px-8 py-3 border border-slate-300 dark:border-slate-700 hover:border-blue-500 hover:text-blue-500 dark:text-white rounded-lg font-medium transition flex items-center justify-center gap-2"
                    >
                        <Download size={18} /> Download CV
                    </a>
                </div>
            </motion.div>
        </section>
    );
};

export default Hero;