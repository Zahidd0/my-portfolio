import React, { useState } from 'react';
import { Link } from 'react-scroll';
import { Menu, X, Sun, Moon } from 'lucide-react';

const Navbar = ({ darkMode, toggleTheme }) => {
    const [isMenuOpen, setIsMenuOpen] = useState(false);

    const navItems = ['Home', 'About', 'Skills', 'Projects', 'Contact'];

    return (
        <nav className="fixed w-full z-50 bg-white/80 dark:bg-slate-900/80 backdrop-blur-md border-b border-slate-200 dark:border-slate-800 transition-colors duration-300">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between items-center h-16">
                    {/* Logo */}
                    <h1 className="text-2xl font-bold bg-linear-to-r from-blue-500 to-cyan-400 bg-clip-text text-transparent cursor-pointer">
                        Zahid.<span className="text-slate-500 dark:text-slate-400">dev</span>
                    </h1>

                    {/* Desktop Menu */}
                    <div className="hidden md:flex space-x-8 items-center">
                        {navItems.map((item) => (
                            <Link
                                key={item}
                                to={item.toLowerCase()}
                                spy={true} // Highlighting active link
                                smooth={true}
                                offset={-70} // Prevents header from covering section title
                                duration={500}
                                className="hover:text-blue-500 cursor-pointer transition font-medium text-slate-700 dark:text-slate-300"
                                activeClass="text-blue-500" // Colors the link when you are on that section
                            >
                                {item}
                            </Link>
                        ))}

                        {/* Dark Mode Toggle Button */}
                        <button
                            onClick={toggleTheme}
                            className="p-2 rounded-full bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 transition-all text-slate-700 dark:text-slate-300"
                            aria-label="Toggle Theme"
                        >
                            {/* If darkMode is true, show Sun (to switch to light). If false, show Moon. */}
                            {darkMode ? <Sun size={20} className="text-yellow-400" /> : <Moon size={20} className="text-blue-400" />}
                        </button>
                    </div>

                    {/* Mobile Menu Button Group */}
                    <div className="md:hidden flex items-center gap-4">
                        <button
                            onClick={toggleTheme}
                            className="p-2 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300"
                        >
                            {darkMode ? <Sun size={20} className="text-yellow-400" /> : <Moon size={20} className="text-blue-400" />}
                        </button>
                        <button
                            onClick={() => setIsMenuOpen(!isMenuOpen)}
                            className="text-slate-700 dark:text-slate-300 p-1"
                        >
                            {isMenuOpen ? <X size={28} /> : <Menu size={28} />}
                        </button>
                    </div>
                </div>
            </div>

            {/* Mobile Dropdown */}
            {isMenuOpen && (
                <div className="md:hidden bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800 transition-all">
                    {navItems.map((item) => (
                        <Link
                            key={item}
                            to={item.toLowerCase()}
                            spy={true}
                            smooth={true}
                            offset={-70}
                            duration={500}
                            onClick={() => setIsMenuOpen(false)}
                            className="block px-4 py-4 text-center hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-300 cursor-pointer border-t border-slate-100 dark:border-slate-800"
                        >
                            {item}
                        </Link>
                    ))}
                </div>
            )}
        </nav>
    );
};

export default Navbar;