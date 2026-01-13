import React from "react";
import { motion } from "motion/react";
import { GraduationCap, Award, ExternalLink } from "lucide-react";

const Education = () => {
  const educationData = [
    {
      degree: "Dual Degree Integrated (B.Tech + M.Tech) in CSE",
      institution: "IIITDM Kancheepuram, Chennai",
      period: "07/2019 - 05/2024",
      icon: <GraduationCap size={24} />,
    },
    {
      degree: "Class XII - Maths, Physics, Chemistry",
      institution: "Narayana Junior College, Visakhapatnam",
      period: "07/2017 - 03/2019",
      icon: <GraduationCap size={24} />,
    },
    {
      degree: "Class X",
      institution: "Bhashyam Public High School, Visakhapatnam",
      period: "07/2016 - 03/2017",
      icon: <GraduationCap size={24} />,
    },
  ];

  const certificationsData = [
    {
      title: "Full Stack Web Development (MERN Stack)",
      issuer: "Cuvette",
      date: "Oct 2024 – Jun 2025 (Ongoing)",
      link: null,
    },
    {
      title: "Cloud Computing",
      issuer: "NPTEL",
      date: "Score: 72%, 2023",
      link: "https://drive.google.com/file/d/1V4aZaG9fqbG6hMsmKDvw5RuLIfeIZc9W/view",
    },
    {
      title: "The Joy of Computing using Python",
      issuer: "NPTEL",
      date: "Score: 64%, 2023",
      link: "https://drive.google.com/file/d/1nnG2wpHEcTa1-5zfBehSWOp0QivmJRAG/view",
    },
    {
      title: "Programming in Java",
      issuer: "NPTEL",
      date: "Score: 87%, 2022",
      link: "https://drive.google.com/file/d/1I1ONLBhzf9EgFl6-Vb-65fmWJeyi6zIh/view",
    },
  ];

  return (
    <div className="max-w-4xl mx-auto space-y-16">

      {/* Education Section */}
      <section>
        <div className="mb-8 flex items-center gap-3">
          <div className="p-2 bg-blue-500/10 rounded-lg text-blue-400">
            <GraduationCap size={28} />
          </div>
          <h1 className="text-3xl font-bold text-white">Education</h1>
        </div>

        <div className="space-y-6">
          {educationData.map((edu, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.1 }}
              viewport={{ once: true }}
              className="glass-panel p-6 rounded-2xl border border-white/5 flex gap-4 items-start"
            >
              <div className="p-3 bg-white/5 rounded-full shrink-0 text-slate-300">
                {edu.icon}
              </div>
              <div>
                <h3 className="text-xl font-bold text-slate-200">{edu.degree}</h3>
                <p className="text-blue-400 font-medium">{edu.institution}</p>
                <p className="text-slate-500 text-sm mt-1">{edu.period}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Certifications Section */}
      <section>
        <div className="mb-8 flex items-center gap-3">
          <div className="p-2 bg-amber-500/10 rounded-lg text-amber-400">
            <Award size={28} />
          </div>
          <h1 className="text-3xl font-bold text-white">Certifications</h1>
        </div>

        <div className="grid md:grid-cols-2 gap-4">
          {certificationsData.map((cert, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              viewport={{ once: true }}
              className="glass-panel p-5 rounded-2xl border border-white/5 hover:bg-white/5 transition-colors group"
            >
              <div className="flex justify-between items-start mb-2">
                <h3 className="font-bold text-slate-200 pr-2">{cert.title}</h3>
                {cert.link && (
                  <a href={cert.link} target="_blank" rel="noopener noreferrer" className="text-slate-500 hover:text-white transition-colors">
                    <ExternalLink size={18} />
                  </a>
                )}
              </div>
              <p className="text-slate-400 text-sm">{cert.issuer}</p>
              <p className="text-slate-500 text-xs mt-2">{cert.date}</p>
            </motion.div>
          ))}
        </div>
      </section>

    </div>
  );
};

export default Education;
