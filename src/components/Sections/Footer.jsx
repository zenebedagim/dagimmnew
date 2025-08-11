import { useRef } from "react";
import { useTheme } from "../context/ThemeContext";
import { useInView, useScroll, useTransform, motion } from "framer-motion";
// Importing icons from react-icons. Make sure you have it installed: npm install react-icons
import { FaGithub, FaEnvelope, FaTelegramPlane, FaLinkedin } from "react-icons/fa";

const Footer = () => {
  const { isDarkMode } = useTheme();
  const footerRef = useRef(null);
  const isInView = useInView(footerRef, { once: true, margin: "-50px" });

  // Use useScroll to link scroll position to animations if needed elsewhere,
  // but for the footer entrance, useInView is often sufficient.
  const { scrollYProgress } = useScroll();
  const scrollY = useTransform(scrollYProgress, [0, 1], [0, -50]); // Example: Could be used for a parallax effect if the footer was fixed.

  const socialLinks = [
    {
      name: "Github",
      icon: <FaGithub size={24} />,
      url: "YOUR_GITHUB_PROFILE_URL",
      color: "hover:text-blue-500", // Tailwind color class
    },
    {
      name: "Email",
      icon: <FaEnvelope size={24} />,
      url: "mailto:",
      color: "hover:text-red-500",
    },
    {
      name: "Telegram",
      icon: <FaTelegramPlane size={24} />,
      url: "https://t.me/@Dagics",
      color: "hover:text-blue-400",
    },
    {
      name: "LinkedIn",
      icon: <FaLinkedin size={24} />,
      url: "YOUR_LINKEDIN_PROFILE_URL",
      color: "hover:text-blue-700",
    },
  ];

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  // Component for the animated gradient line
  const AnimatedGradientLine = () => (
    <div className="relative w-full h-px overflow-hidden mb-8">
      {/* Base line */}
      <motion.div
        className={`absolute inset-0 h-px bg-gradient-to-r ${isDarkMode ? "from-transparent via-blue-500 to-transparent" : "from-transparent via-blue-600 to-transparent"}`}
      />
      {/* Animated glow */}
      <motion.div
        className={`absolute top-0 h-px w-32 bg-gradient-to-r ${isDarkMode ? "from-blue-400 via-purple-500 to-blue-400" : "from-blue-500 via-purple-600 to-blue-500"} blur-sm`}
        initial={{ x: "-50%" }}
        animate={{
          x: ["-50%", "calc(100vw + 50%)"], // Animate from off-screen left to off-screen right
        }}
        transition={{
          x: {
            repeat: Infinity,
            repeatType: "loop",
            duration: 8, // Slower duration for a smoother, more subtle effect
            ease: "linear",
            delay: 1,
          },
        }}
      />
    </div>
  );

  return (
    <motion.footer
      ref={footerRef}
      className={`relative py-12 ${isDarkMode ? "bg-gray-900 text-gray-200" : "bg-gray-50 text-gray-800"} transition-colors duration-500`}
      initial={{ opacity: 0, y: 50 }}
      animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
      transition={{ duration: 0.9, ease: "easeOut" }}
    >
      <div className="container mx-auto px-4 flex flex-col items-center">
        {/* Animated Gradient Line */}
        <AnimatedGradientLine />

        {/* Social Links with individual animations */}
        <div className="flex gap-6 mb-6">
          {socialLinks.map((link, index) => (
            <motion.a
              key={link.name}
              href={link.url}
              target="_blank"
              rel="noopener noreferrer"
              className={`transition-colors duration-300 ${isDarkMode ? "text-gray-400" : "text-gray-600"} ${link.color}`}
              aria-label={link.name}
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
              transition={{ duration: 0.6, delay: 0.2 + index * 0.1 }} // Staggered entry animation
              whileHover={{ scale: 1.2, rotate: 5 }} // Subtle hover animation
              whileTap={{ scale: 0.9 }}
            >
              {link.icon}
            </motion.a>
          ))}
        </div>

        {/* Back to Top Button */}
        <motion.button
          onClick={scrollToTop}
          className={`mb-8 px-6 py-2 rounded-full text-sm font-semibold transition-all duration-300
            ${isDarkMode ? "bg-blue-600 text-white hover:bg-blue-700 shadow-lg" : "bg-blue-500 text-white hover:bg-blue-600 shadow-md"}`}
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.6, delay: socialLinks.length * 0.1 + 0.3 }} // Delay after social links
          whileHover={{ scale: 1.05, boxShadow: "0 8px 15px rgba(0,0,0,0.2)" }} // Lift and shadow on hover
          whileTap={{ scale: 0.95 }}
        >
          Back to top
        </motion.button>

        {/* Copyright Text with animation */}
        <motion.p
          className="text-sm text-center"
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : { opacity: 0 }}
          transition={{ duration: 0.6, delay: socialLinks.length * 0.1 + 0.6 }} // Delay after button
        >
          &copy; {new Date().getFullYear()} Your Company Name. All rights reserved.
        </motion.p>
      </div>
    </motion.footer>
  );
};

export default Footer;