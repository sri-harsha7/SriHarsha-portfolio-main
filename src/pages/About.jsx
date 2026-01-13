import React from "react";
import { motion } from "motion/react";
import { Star, Globe, User, Zap } from "lucide-react";
import profilePic from "../assets/Profile.jpeg";

const About = () => {
  return (
    <div className="max-w-6xl mx-auto space-y-8">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex flex-col md:flex-row gap-8 items-start"
      >
        {/* Profile Card / Sidebar */}
        <div className="md:w-1/3 w-full p-6 glass-panel rounded-3xl border border-white/5 flex flex-col items-center text-center sticky top-24">
          <div className="w-40 h-40 rounded-full overflow-hidden border-2 border-slate-700 shadow-xl mb-6 relative group">
            <div className="absolute inset-0 bg-blue-500/0 group-hover:bg-blue-500/20 transition-colors duration-500"></div>
            <img src={profilePic} alt="Profile" className="w-full h-full object-cover" />
          </div>
          <h2 className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-white to-slate-400">
            Sri Harsha
          </h2>
          <p className="text-slate-400 mt-2 text-sm">Full Stack Developer | Problem Solver</p>

          <div className="mt-6 w-full space-y-4 text-left">
            <div className="p-4 bg-white/5 rounded-xl border border-white/5">
              <div className="flex items-center gap-3 text-sm text-slate-300 mb-1">
                <Globe size={16} className="text-blue-400" /> Location
              </div>
              <div className="font-semibold px-1">India</div>
            </div>
            <div className="p-4 bg-white/5 rounded-xl border border-white/5">
              <div className="flex items-center gap-3 text-sm text-slate-300 mb-1">
                <Zap size={16} className="text-amber-400" /> Availability
              </div>
              <div className="font-semibold text-green-400 px-1">Available for work</div>
            </div>
          </div>
        </div>

        {/* Main Content - Bento Grid Style */}
        <div className="md:w-2/3 w-full grid grid-cols-1 md:grid-cols-2 gap-4">

          {/* Bio Box */}
          <div className="glass-panel p-8 rounded-3xl md:col-span-2 border border-white/5">
            <div className="flex items-center gap-3 mb-4">
              <div className="p-2 bg-purple-500/10 rounded-lg text-purple-400">
                <User size={24} />
              </div>
              <h3 className="text-2xl font-bold">About Me</h3>
            </div>
            <p className="text-slate-300 leading-relaxed text-lg">
              I am a recent Computer Science graduate with a strong passion for Full Stack Development.
              My goal is to leverage my technical skills to build robust, scalable web applications that solve real-world problems.
              I thrive in environments where innovation and continuous learning are encouraged.
            </p>
            <p className="text-slate-400 leading-relaxed mt-4">
              Whether it's crafting pixel-perfect UIs with <span className="text-white font-medium">React & Tailwind</span> or
              architecting efficient backends, I enjoy every part of the development stack.
            </p>
          </div>

          {/* Stat / Highlight Box 1 */}
          <div className="glass-panel p-6 rounded-3xl border border-white/5 card-hover">
            <h4 className="text-slate-400 text-sm font-medium uppercase tracking-wider mb-2">Experience</h4>
            <div className="text-3xl font-bold text-white">Fresh Grad</div>
            <p className="text-slate-500 text-sm mt-1">Ready to start my career</p>
          </div>

          {/* Stat / Highlight Box 2 */}
          <div className="glass-panel p-6 rounded-3xl border border-white/5 card-hover">
            <h4 className="text-slate-400 text-sm font-medium uppercase tracking-wider mb-2">Projects</h4>
            <div className="text-3xl font-bold text-white">5+</div>
            <p className="text-slate-500 text-sm mt-1">Completed academic projects</p>
          </div>

          {/* Interests Box */}
          <div className="glass-panel p-8 rounded-3xl md:col-span-2 border border-white/5">
            <div className="flex items-center gap-3 mb-6">
              <div className="p-2 bg-yellow-500/10 rounded-lg text-yellow-400">
                <Star size={24} />
              </div>
              <h3 className="text-xl font-bold">Interests</h3>
            </div>
            <div className="flex flex-wrap gap-2">
              {["Web Development", "UI/UX Design", "Machine Learning", "Open Source", "Problem Solving"].map((tag) => (
                <span key={tag} className="px-4 py-2 bg-white/5 rounded-full text-slate-300 text-sm border border-white/5 hover:bg-white/10 transition-colors cursor-default">
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </div>

      </motion.div>
    </div>
  );
};

export default About;
