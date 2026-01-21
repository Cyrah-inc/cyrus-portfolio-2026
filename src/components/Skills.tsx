import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef, useState } from "react";
import { Code, Server, Brain, Database, Wrench } from "lucide-react";

const skillCategories = [
  {
    title: "Frontend",
    icon: Code,
    color: "from-cyan-400 to-blue-500",
    skills: [
      { name: "React & React Native", level: 95 },
      { name: "JavaScript/TypeScript", level: 90 },
      { name: "HTML5 & CSS3", level: 95 },
      { name: "Tailwind CSS", level: 90 },
    ],
  },
  {
    title: "Backend",
    icon: Server,
    color: "from-green-400 to-emerald-500",
    skills: [
      { name: "Python", level: 92 },
      { name: "Django & Flask", level: 88 },
      { name: "PHP", level: 80 },
      { name: "RESTful APIs", level: 90 },
    ],
  },
  {
    title: "AI & Machine Learning",
    icon: Brain,
    color: "from-purple-400 to-pink-500",
    skills: [
      { name: "TensorFlow", level: 85 },
      { name: "AI Model Training", level: 88 },
      { name: "RAG Systems", level: 85 },
      { name: "Data Annotation", level: 90 },
    ],
  },
  {
    title: "Databases",
    icon: Database,
    color: "from-orange-400 to-red-500",
    skills: [
      { name: "MySQL", level: 90 },
      { name: "MongoDB", level: 85 },
      { name: "SQLite", level: 88 },
      { name: "Database Design", level: 85 },
    ],
  },
  {
    title: "Tools & Others",
    icon: Wrench,
    color: "from-indigo-400 to-violet-500",
    skills: [
      { name: "Git & GitHub", level: 92 },
      { name: "Figma", level: 80 },
      { name: "UI Path Automation", level: 85 },
      { name: "JSON & Ajax", level: 90 },
    ],
  },
];

type ViewMode = "developer" | "recruiter";

const recruiterDescriptions: Record<string, string> = {
  "Frontend": "Creates beautiful, responsive user interfaces that work flawlessly across all devices and browsers.",
  "Backend": "Builds robust server-side systems that handle complex business logic and scale with your needs.",
  "AI & Machine Learning": "Implements intelligent automation and data-driven solutions to solve complex problems.",
  "Databases": "Designs efficient data architectures that ensure fast access and data integrity.",
  "Tools & Others": "Uses modern development workflows and design tools for efficient collaboration.",
};

export const Skills = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [viewMode, setViewMode] = useState<ViewMode>("developer");

  return (
    <section id="skills" className="py-24">
      <div className="container mx-auto px-6">
        <motion.div
          ref={ref}
          className="max-w-6xl mx-auto"
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
        >
          {/* Section Header */}
          <div className="text-center mb-12">
            <motion.p
              className="text-primary font-medium mb-2"
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5 }}
            >
              What I bring to the table
            </motion.p>
            <motion.h2
              className="section-heading"
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.1 }}
            >
              Skills & <span className="gradient-text">Expertise</span>
            </motion.h2>
            
            {/* View Toggle */}
            <motion.div
              className="flex justify-center mt-6"
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.2 }}
            >
              <div className="inline-flex rounded-xl bg-secondary p-1">
                <button
                  onClick={() => setViewMode("developer")}
                  className={`px-6 py-2 rounded-lg text-sm font-medium transition-all duration-300 ${
                    viewMode === "developer"
                      ? "bg-primary text-primary-foreground shadow-lg"
                      : "text-muted-foreground hover:text-foreground"
                  }`}
                >
                  Developer View
                </button>
                <button
                  onClick={() => setViewMode("recruiter")}
                  className={`px-6 py-2 rounded-lg text-sm font-medium transition-all duration-300 ${
                    viewMode === "recruiter"
                      ? "bg-primary text-primary-foreground shadow-lg"
                      : "text-muted-foreground hover:text-foreground"
                  }`}
                >
                  Recruiter View
                </button>
              </div>
            </motion.div>
          </div>

          {/* Skills Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {skillCategories.map((category, categoryIndex) => (
              <motion.div
                key={category.title}
                className="glass-card p-6 rounded-2xl border border-border/50 hover:border-primary/30 transition-all duration-300"
                initial={{ opacity: 0, y: 40 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: 0.3 + categoryIndex * 0.1 }}
                whileHover={{ y: -5 }}
              >
                {/* Category Header */}
                <div className="flex items-center gap-3 mb-4">
                  <div className={`w-10 h-10 rounded-lg bg-gradient-to-br ${category.color} flex items-center justify-center`}>
                    <category.icon className="w-5 h-5 text-white" />
                  </div>
                  <h3 className="text-lg font-semibold text-foreground">{category.title}</h3>
                </div>

                {viewMode === "recruiter" ? (
                  <p className="text-muted-foreground text-sm leading-relaxed">
                    {recruiterDescriptions[category.title]}
                  </p>
                ) : (
                  <div className="space-y-4">
                    {category.skills.map((skill, skillIndex) => (
                      <div key={skill.name}>
                        <div className="flex justify-between text-sm mb-1">
                          <span className="text-foreground font-medium">{skill.name}</span>
                          <span className="text-muted-foreground">{skill.level}%</span>
                        </div>
                        <div className="skill-bar">
                          <motion.div
                            className={`skill-bar-fill bg-gradient-to-r ${category.color}`}
                            initial={{ width: 0 }}
                            animate={isInView ? { width: `${skill.level}%` } : {}}
                            transition={{
                              duration: 1,
                              delay: 0.5 + categoryIndex * 0.1 + skillIndex * 0.1,
                              ease: "easeOut",
                            }}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};
