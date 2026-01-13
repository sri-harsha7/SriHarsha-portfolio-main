import React from "react";
import { motion } from "motion/react";
import { Code2, Server, Wrench, Database } from "lucide-react";

const Skills = () => {
  const customCategories = [
    {
      title: "Frontend Development",
      icon: <Code2 className="text-sky-400" size={32} />,
      skills: ["React", "HTML", "CSS", "JavaScript", "Tailwind CSS"],
    },
    {
      title: "Backend Development",
      icon: <Server className="text-indigo-400" size={32} />,
      skills: ["Node.js", "Express.js", "Java", "Python"],
    },
    {
      title: "Database & Tools",
      icon: <Database className="text-emerald-400" size={32} />,
      skills: ["MongoDB", "Git", "GitHub", "Excel"],
    },
  ];

  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const item = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0 },
  };

  return (
    <div className="max-w-6xl mx-auto">
      <div className="mb-12 text-center md:text-left">
        <h1 className="text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-white to-slate-500 mb-4">
          Technical Arsenal
        </h1>
        <p className="text-slate-400 max-w-2xl">
          A curated list of technologies and tools I use to build seamless digital experiences.
        </p>
      </div>

      <motion.div
        variants={container}
        initial="hidden"
        animate="show"
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
      >
        {customCategories.map((category, idx) => (
          <motion.div
            key={idx}
            variants={item}
            className="glass-panel p-6 rounded-3xl border border-white/5 relative overflow-hidden group hover:border-white/10 transition-colors"
          >
            <div className="absolute top-0 right-0 p-3 opacity-10 group-hover:opacity-20 transition-opacity transform group-hover:scale-110 duration-500">
              {category.icon}
            </div>

            <div className="flex items-center gap-4 mb-6">
              <div className="p-3 bg-white/5 rounded-xl text-white">
                {category.icon}
              </div>
              <h2 className="text-xl font-semibold text-slate-200">{category.title}</h2>
            </div>

            <div className="flex flex-wrap gap-2">
              {category.skills.map((skill) => (
                <span
                  key={skill}
                  className="px-3 py-1.5 text-sm bg-black/40 border border-white/5 rounded-lg text-slate-300 hover:text-white hover:border-white/20 transition-colors"
                >
                  {skill}
                </span>
              ))}
            </div>
          </motion.div>
        ))}
      </motion.div>
    </div>
  );
};

export default Skills;
