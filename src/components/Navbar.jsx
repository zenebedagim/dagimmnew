import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Code2, Sun, Moon, Menu, X } from 'lucide-react';
import { useTheme } from './context/ThemeContext';

const Navbar = () => {
    const { isDarkMode, toggleTheme } = useTheme();
    const [isMenuOpen, setIsMenuOpen] = useState(false);

    const scrollToSection = (sectionId) => {
        const element = document.getElementById(sectionId);
        if (element) {
            element.scrollIntoView({ behavior: "smooth" });
            setIsMenuOpen(false);
        }
    };

    return (
        <motion.nav
            initial={{ opacity: 0, y: -50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className={`fixed top-0 w-full z-50 px-6 py-4 ${isDarkMode ? "bg-gray-950/80" : "bg-gray-50/80"} backdrop-blur-md border-b ${isDarkMode ? "border-gray-800" : "border-gray-200"}`}
        >
            <div className='max-w-7xl mx-auto flex items-center justify-between'>
                {/* Logo and site title */}
                <motion.div whileHover={{ scale: 1.05 }} className='flex items-center space-x-2 text-lg font-semibold'>
                    <Code2 size={24} />
                    <span>Time to Program</span>
                </motion.div>

                {/* Desktop navigation links */}
                <div className='hidden md:flex items-center space-x-8'>
                    {["Home", "Skills", "Work", "About", "Contact"].map((item) => (
                        <motion.button
                            key={item}
                            whileHover={{ y: -2 }}
                            onClick={() => scrollToSection(item.toLowerCase())}
                            className={`text-sm uppercase tracking-wider transition-colors ${isDarkMode ? "text-gray-400 hover:text-white" : "text-gray-600 hover:text-gray-900"}`}
                        >
                            {item}
                        </motion.button>
                    ))}
                    {/* Theme toggle button */}
                    <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        onClick={toggleTheme}
                        className={`p-2 rounded-full transition-colors ${isDarkMode ? "text-gray-400 hover:text-white hover:bg-gray-800" : "text-gray-600 hover:text-gray-900 hover:bg-gray-200"}`}
                    >
                        {isDarkMode ? <Sun size={18} /> : <Moon size={18} />}
                    </motion.button>
                </div>

                {/* Mobile menu button (Hamburger/X icon) */}
                <div className='md:hidden flex items-center'>
                    <motion.button
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.9 }}
                        onClick={() => setIsMenuOpen(!isMenuOpen)}
                        className={`p-2 rounded-full transition-colors ${isDarkMode ? "text-gray-400 hover:text-white hover:bg-gray-800" : "text-gray-600 hover:text-gray-900 hover:bg-gray-200"}`}
                    >
                        {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
                    </motion.button>
                </div>
            </div>

            {/* Mobile menu overlay */}
            <AnimatePresence>
                {isMenuOpen && (
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -20 }}
                        transition={{ duration: 0.3 }}
                        className={`md:hidden flex flex-col space-y-4 px-4 py-4 mt-4 rounded-lg ${isDarkMode ? "bg-gray-900" : "bg-gray-100"}`}
                    >
                        {["Home", "Skills", "Work", "About", "Contact"].map((item) => (
                            <motion.button
                                key={item}
                                whileTap={{ scale: 0.95 }}
                                onClick={() => scrollToSection(item.toLowerCase())}
                                className={`text-base uppercase tracking-wider text-left py-2 px-3 rounded-md transition-colors ${isDarkMode ? "text-gray-300 hover:text-white hover:bg-gray-800" : "text-gray-700 hover:text-gray-900 hover:bg-gray-200"}`}
                            >
                                {item}
                            </motion.button>
                        ))}
                        {/* Theme toggle in mobile menu */}
                        <motion.button
                            whileTap={{ scale: 0.95 }}
                            onClick={toggleTheme}
                            className={`flex items-center justify-start space-x-2 text-base uppercase tracking-wider text-left py-2 px-3 rounded-md transition-colors ${isDarkMode ? "text-gray-300 hover:text-white hover:bg-gray-800" : "text-gray-700 hover:text-gray-900 hover:bg-gray-200"}`}
                        >
                            {isDarkMode ? <Sun size={18} /> : <Moon size={18} />}
                            <span>{isDarkMode ? "Light Mode" : "Dark Mode"}</span>
                        </motion.button>
                    </motion.div>
                )}
            </AnimatePresence>
        </motion.nav>
    );
};

export default Navbar;