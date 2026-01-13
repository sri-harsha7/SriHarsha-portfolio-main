import React from "react";
import { motion } from "motion/react";
import { ExternalLink, Github, Folder } from "lucide-react";

const Projects = () => {
  const projects = [
    {
      type: "Featured Project",
      name: "Imager - Text-to-Image",
      description: "AI-powered SaaS that transforms text into stunning images using the ClipDrop API. Full MERN stack implementation with robust error handling and responsive design.",
      tags: ["MongoDB", "Express", "React", "Node.js", "ClipDrop API"],
      link: "https://github.com/sri-harsha7/IMAGER",
    },
    {
      type: "Research",
      name: "Hyper-Heuristics Optimization",
      description: "Applied advanced hyper-heuristic techniques to solve the Maximally Diverse Grouping Problem. Comparative analysis of algorithms like SSGA and VNS.",
      tags: ["Python", "Algorithms", "Optimization", "Research"],
      link: null, // No link provided in original
    },
    {
      type: "Data Analysis",
      name: "World Cup 2007 Analysis",
      description: "Comprehensive Exploratory Data Analysis (EDA) on cricket datasets to uncover performance patterns. Visualized insights using Matplotlib and Seaborn.",
      tags: ["Python", "Pandas", "Matplotlib", "Data Science"],
      link: null,
    },
  ];

  return (
    <div className="max-w-6xl mx-auto">
      <div className="mb-12">
        <h1 className="text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-white to-slate-500 mb-4">
          Featured Projects
        </h1>
        <p className="text-slate-400">
          A selection of my academic work, research, and personal projects.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {projects.map((project, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ delay: index * 0.1 }}
            viewport={{ once: true }}
            className="group relative"
          >
            <div className="absolute -inset-0.5 bg-gradient-to-r from-sky-500 to-indigo-500 rounded-3xl blur opacity-20 group-hover:opacity-60 transition duration-500"></div>
            <div className="relative glass-panel rounded-3xl p-8 h-full flex flex-col border border-white/5 hover:bg-slate-900/80 transition-colors">

              <div className="flex justify-between items-start mb-6">
                <div className="p-3 bg-indigo-500/10 rounded-xl text-indigo-400">
                  <Folder size={24} />
                </div>
                {project.link && (
                  <a
                    href={project.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-2 text-slate-400 hover:text-white transition-colors"
                  >
                    <ExternalLink size={20} />
                  </a>
                )}
              </div>

              <div className="mb-4">
                <span className="text-xs font-semibold tracking-wider text-sky-400 uppercase mb-2 block">
                  {project.type}
                </span>
                <h3 className="text-2xl font-bold text-white mb-3 group-hover:text-sky-300 transition-colors">
                  {project.name}
                </h3>
                <p className="text-slate-400 leading-relaxed text-sm">
                  {project.description}
                </p>
              </div>

              <div className="mt-auto pt-6 flex flex-wrap gap-2">
                {project.tags.map(tag => (
                  <span key={tag} className="text-xs px-3 py-1 bg-white/5 rounded-full text-slate-300 border border-white/5">
                    {tag}
                  </span>
                ))}
              </div>

            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default Projects;
