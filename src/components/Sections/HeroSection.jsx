import React from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowDown, Mail } from 'lucide-react';
import { FiGithub, FiLinkedin } from 'react-icons/fi';
import { useTheme } from '../context/ThemeContext';

import PROFIEL_PIC from '../../assets/PROFIEL_PIC.jpg';

const HeroSection = () => {
  const { isDarkMode } = useTheme();

  const { scrollY } = useScroll();
  const heroY = useTransform(scrollY, [0, 500], [0, -100]);

  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.3,
      },
    },
  };

  const itemVariants = {
    hidden: { y: 30, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 0.8,
        ease: 'easeOut',
      },
    },
  };

  const textVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 0.8,
        ease: 'easeOut',
      },
    },
  };

  const imageVariants = {
    hidden: { x: 20, opacity: 0 },
    visible: {
      x: 0,
      opacity: 1,
      transition: {
        duration: 1,
        ease: 'easeOut',
        delay: 0.5,
      },
    },
  };

  return (
    <div className={`min-h-screen transition-all duration-500 ${isDarkMode ? 'bg-gray-950 text-white' : 'bg-gray-50 text-gray-900'}`}>
      <motion.section id='home' className='relative overflow-hidden flex flex-col items-center justify-center pt-24 md:pt-32 pb-16 px-4 text-center' style={{ y: heroY }}>
        {/* Animated Background Gradients */}
        <motion.div animate={{ scale: [1, 1.1, 1], rotate: [0, 180, 360] }} transition={{ duration: 20, repeat: Infinity, ease: 'linear' }} className={`absolute top-20 right-20 w-64 h-64 rounded-full blur-3xl opacity-10 ${isDarkMode ? 'bg-blue-500' : 'bg-blue-400'}`}></motion.div>
        <motion.div animate={{ scale: [1, 1.1, 1], rotate: [0, 180, 360] }} transition={{ duration: 20, repeat: Infinity, ease: 'linear' }} className={`absolute bottom-20 left-20 w-64 h-64 rounded-full blur-3xl opacity-10 ${isDarkMode ? 'bg-purple-500' : 'bg-purple-400'}`}></motion.div>

        <motion.div
          className='relative z-10 flex flex-col items-center'
          initial='hidden'
          animate='visible'
          variants={containerVariants}
        >
          {/* Profile Picture */}
          <motion.div variants={imageVariants} className='mb-8'>
            <motion.div
              whileHover={{ scale: 1.05 }}
              className={`w-32 h-32 rounded-full overflow-hidden border-4 ${isDarkMode ? 'border-gray-800' : 'border-gray-300'} shadow-2xl mx-auto`}
            >
              <img src={PROFIEL_PIC} alt='profile' className='w-full h-full object-cover' />
            </motion.div>
          </motion.div>

          {/* Role */}
          <motion.div variants={textVariants} className={`text-sm uppercase tracking-widest ${isDarkMode ? 'text-gray-500' : 'text-gray-600'} mb-4`}>
            Full Stack Developer
          </motion.div>

          {/* Main Headline */}
          <motion.h1 variants={itemVariants} className='text-3xl md:text-5xl font-bold mb-4'>
            <span className={`${isDarkMode ? 'text-white' : 'text-gray-900'}`}>Building digital experiences</span>
            <br />
            <span className={`${isDarkMode ? 'text-white' : 'text-gray-900'}`}>that matter</span>
          </motion.h1>

          {/* Description */}
          <motion.p variants={itemVariants} className={`text-base md:text-lg ${isDarkMode ? 'text-gray-400' : 'text-gray-600'} mb-8 max-w-xl mx-auto font-light leading-relaxed`}>
            I craft beautiful, functional web applications with modern technologies and thoughtful user experiences.
          </motion.p>

          {/* Buttons */}
          <motion.div variants={itemVariants} className='flex flex-col md:flex-row gap-4 mb-8'>
            <motion.button
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => scrollToSection('work')}
              className={`bg-blue-600 text-white px-8 py-3 rounded-full text-sm uppercase tracking-wider font-medium transition-all duration-300 hover:bg-blue-700`}
            >
              View work
            </motion.button>
            <motion.button
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => scrollToSection('contact')}
              className={`border ${isDarkMode ? 'border-gray-700 hover:border-gray-600 text-gray-300' : 'border-gray-300 hover:border-gray-400 text-gray-700'} px-8 py-3 rounded-full text-sm uppercase tracking-wider font-medium transition-all duration-300`}
            >
              Get in Touch
            </motion.button>
          </motion.div>

          {/* Social Icons */}
          <motion.div variants={itemVariants} className='flex gap-4 mb-8'>
            {[
              { icon: FiGithub, href: '#' },
              { icon: FiLinkedin, href: '#' },
              { icon: Mail, href: '#' },
            ].map((social, index) => (
              <motion.a
                key={index}
                href={social.href}
                whileHover={{ y: -3, scale: 1.1 }}
                className={`p-3 rounded-full transition-colors ${isDarkMode ? 'text-gray-400 hover:text-white hover:bg-gray-800' : 'text-gray-600 hover:text-gray-900 hover:bg-gray-200'}`}
              >
                <social.icon size={20} />
              </motion.a>
            ))}
          </motion.div>

          {/* Tech Stack */}
          <motion.div variants={itemVariants} className='flex gap-2 text-sm md:text-base mb-8'>
            <span className={isDarkMode ? 'text-gray-700' : 'text-gray-400'}>React</span>
            <span className={isDarkMode ? 'text-gray-700' : 'text-gray-400'}>•</span>
            <span className={isDarkMode ? 'text-gray-700' : 'text-gray-400'}>Next.js</span>
            <span className={isDarkMode ? 'text-gray-700' : 'text-gray-400'}>•</span>
            <span className={isDarkMode ? 'text-gray-700' : 'text-gray-400'}>TypeScript</span>
          </motion.div>

          {/* Scroll Down Indicator */}
          <motion.div variants={itemVariants} animate={{ y: [0, 8, 0] }} transition={{ duration: 2, repeat: Infinity }} className='mt-8'>
            <ArrowDown size={20} className={isDarkMode ? 'text-gray-600' : 'text-gray-400'} />
          </motion.div>
        </motion.div>
      </motion.section>
    </div>
  );
};

export default HeroSection;