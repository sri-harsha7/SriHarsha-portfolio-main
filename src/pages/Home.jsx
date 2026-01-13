import React from "react";
import { motion } from "motion/react";
import { ArrowRight, Download, Github, Linkedin, Mail } from "lucide-react";
import { Link } from "react-router-dom";
import Resume from "../assets/Resume.pdf";
import profilePic from "../assets/Profile.jpeg"; // Assuming we want to show it, or maybe just text on Home

const Home = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 100 } }
  };

  return (
    <div className="flex flex-col justify-center min-h-[80vh] relative">

      {/* Decorative Gradient Background tailored for Home */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-sky-500/10 rounded-full blur-[120px] pointer-events-none -z-10" />

      <motion.div
        className="max-w-4xl mx-auto w-full grid md:grid-cols-2 gap-12 items-center"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >

        {/* Text Content */}
        <div className="space-y-6">
          <motion.div variants={itemVariants}>
            <span className="inline-block px-3 py-1 rounded-full bg-blue-500/10 text-blue-400 text-sm font-medium border border-blue-500/20 mb-4">
              Available for work
            </span>
            <h1 className="text-5xl md:text-7xl font-bold tracking-tight text-white mb-2">
              Sri <span className="text-transparent bg-clip-text bg-gradient-to-r from-sky-400 to-indigo-500">Harsha</span>
            </h1>
            <h2 className="text-2xl md:text-3xl text-slate-400 font-light">
              Full Stack Developer
            </h2>
          </motion.div>

          <motion.p variants={itemVariants} className="text-slate-400 leading-relaxed max-w-lg text-lg">
            A passionate Computer Science graduate crafting robust and scalable web applications.
            Transforming ideas into premium digital experiences.
          </motion.p>

          <motion.div variants={itemVariants} className="flex flex-wrap gap-4 pt-4">
            <Link to="/projects">
              <button className="px-6 py-3 rounded-xl bg-white text-black font-semibold hover:bg-slate-200 transition-colors flex items-center gap-2 cursor-pointer">
                View Work <ArrowRight size={18} />
              </button>
            </Link>

            <a href={Resume} download="Sri_Harsha_Resume.pdf">
              <button className="px-6 py-3 rounded-xl bg-white/5 text-white border border-white/10 hover:bg-white/10 transition-colors flex items-center gap-2 cursor-pointer">
                Download Resume <Download size={18} />
              </button>
            </a>
          </motion.div>

          {/* Socials */}
          <motion.div variants={itemVariants} className="flex gap-6 pt-8">
            <SocialLink href="https://github.com/sri-harsha7" icon={<Github size={24} />} />
            <SocialLink href="https://linkedin.com/in/sriharshabasavala" icon={<Linkedin size={24} />} />
            <SocialLink href="mailto:sriharshabasavala@gmail.com" icon={<Mail size={24} />} />
          </motion.div>
        </div>

        {/* Hero Image / Graphic */}
        <motion.div
          variants={itemVariants}
          className="relative hidden md:block" // Hidden on mobile for simple layout
        >
          <div className="relative w-80 h-80 mx-auto">
            <div className="absolute inset-0 bg-gradient-to-tr from-sky-500 to-indigo-500 rounded-3xl rotate-6 opacity-20 blur-xl animate-pulse" />
            <img
              src={profilePic}
              alt="Sri Harsha"
              className="relative w-full h-full object-cover rounded-3xl border border-white/10 shadow-2xl rotate-3 hover:rotate-0 transition-transform duration-500"
            />
          </div>
        </motion.div>

      </motion.div>
    </div>
  );
};

const SocialLink = ({ href, icon }) => (
  <a
    href={href}
    target="_blank"
    rel="noopener noreferrer"
    className="text-slate-500 hover:text-white transition-colors duration-300 transform hover:scale-110"
  >
    {icon}
  </a>
);

export default Home;
