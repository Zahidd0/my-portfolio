import React from 'react';
import { motion } from 'framer-motion';
import { ChevronRight } from 'lucide-react';
import { ABOUT_ME } from '../constants';

const About = () => {
    return (
        <section id="about" className="py-20 px-4 bg-slate-50 dark:bg-slate-800/50 transition-colors duration-300">
            <div className="max-w-6xl mx-auto">
                <motion.h2
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-3xl font-bold mb-12 text-center text-slate-900 dark:text-white"
                >
                    About Me
                </motion.h2>

                <div className="grid md:grid-cols-2 gap-12 items-start">
                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5 }}
                    >
                        <p className="text-lg text-slate-600 dark:text-slate-300 mb-6 leading-relaxed">
                            {ABOUT_ME.intro}
                        </p>
                        <p className="text-lg text-slate-600 dark:text-slate-300 mb-6 leading-relaxed">
                            {ABOUT_ME.careerObjective}
                        </p>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, x: 50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5 }}
                        className="bg-white dark:bg-slate-800 p-8 rounded-2xl shadow-lg border border-slate-200 dark:border-slate-700"
                    >
                        <h3 className="text-xl font-bold mb-4 text-blue-500">Education</h3>
                        <div className="flex items-start gap-4">
                            <div className="mt-1 p-2 bg-blue-500/10 rounded-lg text-blue-500">
                                <ChevronRight size={20} />
                            </div>
                            <div>
                                <h4 className="font-bold text-lg text-slate-900 dark:text-white">{ABOUT_ME.education.degree}</h4>
                                <p className="text-slate-500">{ABOUT_ME.education.institution}</p>
                                <span className="text-sm bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-300 px-3 py-1 rounded-full mt-2 inline-block">
                                    {ABOUT_ME.education.year}
                                </span>
                            </div>
                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
};

export default About;