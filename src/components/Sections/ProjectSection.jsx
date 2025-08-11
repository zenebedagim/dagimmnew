import { useRef } from "react";
// Import motion along with the hooks
import { useInView, motion } from "framer-motion";
// Assuming useTheme is defined and provided in your project
import { useTheme } from "../context/ThemeContext";

// Placeholder for a ProjectCard component and project data
// In a real application, you would import these from other files.
const ProjectCard = ({ project, isDarkMode }) => (
  <motion.div className={`p-6 rounded-xl border-2 transition-colors duration-200 ${isDarkMode ? 'border-gray-800 bg-gray-900/80' : 'border-gray-200 bg-white/80'}`}>
    <h3 className="text-xl font-bold mb-2">{project.title}</h3>
    <p className={`mb-4 ${isDarkMode ? 'text-gray-400' : 'text-gray-600'}`}>{project.description}</p>
    <div className="flex flex-wrap gap-2">
      {project.tags.map(tag => (
        <span key={tag} className={`px-2 py-1 rounded-full text-xs font-medium ${isDarkMode ? 'bg-gray-700 text-gray-200' : 'bg-gray-100 text-gray-700'}`}>{tag}</span>
      ))}
    </div>
  </motion.div>
);

// Sample project data array
const PROJECTS = [
  {
    id: 1,
    title: "E-commerce Platform",
    description: "A full-stack e-commerce site with user authentication, product listings, and a shopping cart.",
    tags: ["React", "Node.js", "MongoDB", "Tailwind CSS"],
    image: "url-to-image",
  },
  {
    id: 2,
    title: "Task Management App",
    description: "A simple and intuitive task manager with drag-and-drop functionality and real-time updates.",
    tags: ["React", "Firebase", "Framer Motion"],
    image: "url-to-image",
  },
];

const ProjectSection = () => {
  const { isDarkMode } = useTheme();
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, margin: "-100px" });

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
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
        duration: 0.6,
      },
    },
  };

  return (
    <section 
      id="work" 
      ref={sectionRef} 
      className={`py-24 px-6 ${isDarkMode ? "bg-gray-950 text-white" : "bg-gray-50 text-gray-900" } relative overflow-hidden`}
    >
      <div className="max-w-6xl mx-auto relative z-10">
        <div className={`absolute top-20 left-1/4 w-96 h-96 rounded-full blur-3xl opacity-5 transition-colors duration-200 ${isDarkMode ? "bg-blue-500" : "bg-blue-400"}`}/>
        <div className={`absolute bottom-20 right-1/4 w-80 h-80 rounded-full blur-3xl opacity-5 transition-colors duration-200 ${isDarkMode ? "bg-purple-500" : "bg-purple-400"}`} />

        <div className="text-center mb-16">
          <motion.div initial="hidden" animate={isInView ? "visible" : "hidden"} variants={containerVariants}>
            <motion.div variants={itemVariants} className={`text-sm uppercase tracking-widest ${isDarkMode ? "text-gray-500" : "text-gray-500"}`}>
              Featured Work
            </motion.div>
            <motion.h2 variants={itemVariants} className={`text-4xl md:text-5xl font-bold mb-4 ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>
              Recent <span className="text-blue-500">Projects</span>
            </motion.h2>
            <motion.p variants={itemVariants} className={`text-lg ${isDarkMode ? "text-gray-400" : "text-gray-600"} max-w-2xl mx-auto font-light`}>
              A collection of projects that showcase my expertise in building modern web applications and solving problems.
            </motion.p>
          </motion.div>
        </div>
        
        {/* Corrected mapping over the PROJECTS array */}
        <motion.div initial="hidden" animate={isInView ? "visible" : "hidden"} variants={containerVariants} className="grid md:grid-cols-2 gap-8">
          {PROJECTS.map((project, index) => (
            <motion.div key={project.id} variants={itemVariants}>
                <ProjectCard project={project} isDarkMode={isDarkMode} />
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}

export default ProjectSection;
