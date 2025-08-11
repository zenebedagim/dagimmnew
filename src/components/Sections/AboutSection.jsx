import { useRef } from "react";
// Import motion along with the hooks
import { motion, useInView, useScroll, useTransform } from "framer-motion";
import { useTheme } from "../context/ThemeContext";

// This is the data for the timeline. You can modify this with your own experience.
const TIMELINE_STEPS = [
  {
    year: "2025 - Present",
    title: "Senior Full Stack Developer",
    company: "Tech Solutions Inc.",
    description:
      "Led the development of a new e-commerce platform, increasing sales by 30%. Implemented a microservices architecture to improve scalability and maintainability.",
  },
  {
    year: "2023 - 2024",
    title: "Software Engineer",
    company: "Innovate Labs",
    description:
      "Developed and maintained web applications for various clients. Collaborated with a team of designers and engineers to deliver high-quality products on time.",
  },
  {
    year: "2012 - 2023",
    title: "Junior Developer",
    company: "Digital Creations",
    description:
      "Assisted in the development of a company website. Gained foundational knowledge in front-end and back-end technologies.",
  },
];

const AboutSection = () => {
  const { isDarkMode } = useTheme();
  const sectionRef = useRef(null);
  const timelineRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, margin: "-100px" });
  const timelineInView = useInView(timelineRef, {
    once: true,
    margin: "-50px",
  });

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  // This transform is for the background blurbs
  const y = useTransform(scrollYProgress, [0, 1], [50, -50]);
  
  // This transform is for the dynamic height of the timeline line
  const { scrollYProgress: timelineScrollYProgress } = useScroll({
    target: timelineRef,
    offset: ["start end", "end center"]
  });

  const timelineHeight = useTransform(
    timelineScrollYProgress,
    [0, 1],
    ["0%", "100%"]
  );

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        ease: "easeOut",
        duration: 0.5,
      },
    },
  };

  const timelineVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.3,
      },
    },
  };

  const stepVariants = {
    hidden: { x: -50, opacity: 0 },
    visible: {
      x: 0,
      opacity: 1,
      transition: {
        duration: 0.6,
        ease: "easeOut",
      },
    },
  };

  return (
    <section
      id="about"
      ref={sectionRef}
      className={`py-24 px-6 ${
        isDarkMode ? "bg-gray-900 text-white" : "bg-white text-gray-900"
      } relative overflow-hidden`}
    >
      <motion.div
        style={{ y }}
        className="absolute inset-0 overflow-hidden"
      >
        <div
          className={`absolute top-40 right-1/3 w-80 h-80 rounded-full blur-3xl opacity-5 ${
            isDarkMode ? "bg-blue-500" : "bg-blue-400"
          }`}
        />
        <div
          className={`absolute bottom-20 left-1/3 w-96 h-96 rounded-full blur-3xl opacity-5 ${
            isDarkMode ? "bg-purple-500" : "bg-purple-400"
          }`}
        />
      </motion.div>
      <div className="max-w-6xl mx-auto relative z-10">
        <motion.div
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          variants={containerVariants}
          className="text-center mb-16"
        >
          <motion.div
            variants={itemVariants}
            className={`text-sm uppercase tracking-widest ${
              isDarkMode ? "text-gray-500" : "text-gray-600"
            } mb-4`}
          >
            My Story
          </motion.div>
          <motion.h2
            variants={itemVariants}
            className={`text-4xl md:text-5xl font-bold mb-4 ${
              isDarkMode ? "text-white" : "text-gray-900"
            }`}
          >
            About <span className="text-blue-500">Me</span>
          </motion.h2>
          <motion.p
            variants={itemVariants}
            className={`text-lg ${
              isDarkMode ? "text-gray-400" : "text-gray-600"
            } max-w-2xl mx-auto font-light`}
          >
            I'm a passionate developer with a love for creating beautiful and
            functional web experiences. My journey has taken me through various
            roles, where I've honed my skills in both front-end and back-end
            development.
          </motion.p>
        </motion.div>

        {/* --- Timeline Section --- */}
        <div ref={timelineRef} className="max-w-4xl mx-auto mt-20">
          <motion.div
            initial="hidden"
            animate={timelineInView ? "visible" : "hidden"}
            variants={timelineVariants}
            className="relative"
          >
            {/* Vertical line for the timeline */}
            <div
              className={`absolute left-2 top-0 bottom-0 w-1 rounded-full ${
                isDarkMode ? "bg-gray-700" : "bg-gray-200"
              }`}
            />
            {/* Dynamic line that "draws" as you scroll */}
            <motion.div
              style={{ height: timelineHeight }}
              className={`absolute left-2 top-0 w-1 rounded-full ${
                isDarkMode ? "bg-blue-500" : "bg-blue-400"
              }`}
            />

            {TIMELINE_STEPS.map((step, index) => (
              // Add a hover effect to lift and scale the card
              <motion.div
                key={index}
                variants={stepVariants}
                className="relative pl-10 pb-16 last:pb-0"
                whileHover={{ y: -5 }}
              >
                {/* Add a hover effect to the timeline circle */}
                <motion.div
                  className={`absolute left-0 top-0 w-5 h-5 rounded-full z-10 transform -translate-x-1/2 ${
                    isDarkMode ? "bg-blue-500 border-2 border-gray-900" : "bg-blue-400 border-2 border-white"
                  }`}
                  whileHover={{ scale: 1.2, transition: { duration: 0.3 } }}
                />
                <div
                  className={`p-6 rounded-xl border transition-colors duration-200 ${isDarkMode ? "bg-gray-800 border-gray-700 hover:border-blue-500" : "bg-gray-50 border-gray-200 hover:border-blue-400"}`}
                >
                  <h3 className={`text-lg font-semibold ${isDarkMode ? "text-white" : "text-gray-900"}`}>
                    {step.title}
                  </h3>
                  <p className={`text-sm ${isDarkMode ? "text-gray-400" : "text-gray-600"}`}>{step.company}</p>
                  <p className={`text-xs mt-2 ${isDarkMode ? "text-gray-500" : "text-gray-400"}`}>{step.year}</p>
                  <p className={`mt-2 ${isDarkMode ? "text-gray-300" : "text-gray-700"}`}>{step.description}</p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
