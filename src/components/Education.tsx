import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { GraduationCap, Award, CheckCircle } from "lucide-react";

const education = [
  {
    degree: "Postgraduate Diploma in Technical Trainer Education",
    institution: "Kenya School of TVET",
    year: "December 2025",
    major: "Technical Trainer Education ICT",
    coursework: ["Educational Technology", "Curriculum Design", "Web Development Instruction"],
    color: "from-purple-500 to-pink-500",
  },
  {
    degree: "Bachelor of Business Information Technology",
    institution: "Muranga University",
    year: "December 2021",
    major: "Business Information Technology",
    honors: "Second Class Honors",
    coursework: ["Web Development", "Database Management", "IT Project Management"],
    color: "from-cyan-500 to-blue-500",
  },
];

const certifications = [
  {
    name: "TensorFlow for AI Development",
    issuer: "Google AI",
    icon: "🧠",
    color: "from-orange-400 to-red-500",
  },
  {
    name: "UI Path Automation Developer",
    issuer: "Simba Technology Limited",
    icon: "🤖",
    color: "from-blue-400 to-indigo-500",
  },
  {
    name: "EC Council Ethical Hacker",
    issuer: "EC-Council",
    icon: "🔐",
    color: "from-green-400 to-emerald-500",
  },
];

export const Education = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="education" className="py-24 bg-secondary/30">
      <div className="container mx-auto px-6">
        <motion.div
          ref={ref}
          className="max-w-6xl mx-auto"
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
        >
          {/* Section Header */}
          <div className="text-center mb-16">
            <motion.p
              className="text-primary font-medium mb-2"
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5 }}
            >
              Academic & Professional Growth
            </motion.p>
            <motion.h2
              className="section-heading"
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.1 }}
            >
              Education & <span className="gradient-text">Certifications</span>
            </motion.h2>
          </div>

          <div className="grid lg:grid-cols-2 gap-12">
            {/* Education */}
            <motion.div
              initial={{ opacity: 0, x: -40 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <div className="flex items-center gap-3 mb-8">
                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center">
                  <GraduationCap className="w-6 h-6 text-primary" />
                </div>
                <h3 className="text-2xl font-bold text-foreground">Academic Background</h3>
              </div>

              <div className="space-y-6">
                {education.map((edu, index) => (
                  <motion.div
                    key={edu.degree}
                    className="glass-card p-6 rounded-2xl border border-border/50 relative overflow-hidden group hover:border-primary/30 transition-all duration-300"
                    initial={{ opacity: 0, y: 20 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.5, delay: 0.3 + index * 0.1 }}
                    whileHover={{ y: -3 }}
                  >
                    {/* Gradient accent */}
                    <div className={`absolute top-0 left-0 w-full h-1 bg-gradient-to-r ${edu.color}`} />
                    
                    <div className="flex justify-between items-start mb-3">
                      <h4 className="text-lg font-bold text-foreground group-hover:text-primary transition-colors pr-4">
                        {edu.degree}
                      </h4>
                      <span className="text-sm text-primary font-medium whitespace-nowrap">{edu.year}</span>
                    </div>
                    
                    <p className="text-muted-foreground mb-2">{edu.institution}</p>
                    <p className="text-sm text-foreground mb-3">
                      <span className="font-medium">Major:</span> {edu.major}
                    </p>
                    
                    {edu.honors && (
                      <span className="inline-block px-3 py-1 rounded-full text-xs font-medium bg-accent/10 text-accent mb-3">
                        {edu.honors}
                      </span>
                    )}
                    
                    <div className="pt-3 border-t border-border/50">
                      <p className="text-xs text-muted-foreground mb-2">Related Coursework:</p>
                      <div className="flex flex-wrap gap-2">
                        {edu.coursework.map((course) => (
                          <span
                            key={course}
                            className="px-2 py-1 text-xs rounded-md bg-secondary text-secondary-foreground"
                          >
                            {course}
                          </span>
                        ))}
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            {/* Certifications */}
            <motion.div
              initial={{ opacity: 0, x: 40 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.3 }}
            >
              <div className="flex items-center gap-3 mb-8">
                <div className="w-12 h-12 rounded-xl bg-accent/10 flex items-center justify-center">
                  <Award className="w-6 h-6 text-accent" />
                </div>
                <h3 className="text-2xl font-bold text-foreground">Professional Certifications</h3>
              </div>

              <div className="space-y-4">
                {certifications.map((cert, index) => (
                  <motion.div
                    key={cert.name}
                    className="glass-card p-5 rounded-xl border border-border/50 flex items-center gap-4 group hover:border-primary/30 transition-all duration-300"
                    initial={{ opacity: 0, y: 20 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.5, delay: 0.4 + index * 0.1 }}
                    whileHover={{ x: 5 }}
                  >
                    <div className={`w-14 h-14 rounded-xl bg-gradient-to-br ${cert.color} flex items-center justify-center text-2xl shrink-0`}>
                      {cert.icon}
                    </div>
                    <div className="flex-1">
                      <h4 className="font-bold text-foreground group-hover:text-primary transition-colors">
                        {cert.name}
                      </h4>
                      <p className="text-sm text-muted-foreground">{cert.issuer}</p>
                    </div>
                    <CheckCircle className="w-5 h-5 text-accent shrink-0" />
                  </motion.div>
                ))}
              </div>

              {/* Soft Skills */}
              <motion.div
                className="mt-8 glass-card p-6 rounded-2xl border border-border/50"
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: 0.7 }}
              >
                <h4 className="font-bold text-foreground mb-4">Core Competencies</h4>
                <div className="grid grid-cols-2 gap-3">
                  {[
                    "Team Leadership",
                    "Project Management",
                    "Technical Training",
                    "Problem Solving",
                    "Communication",
                    "Agile Methodologies",
                  ].map((skill) => (
                    <div key={skill} className="flex items-center gap-2 text-sm text-muted-foreground">
                      <div className="w-2 h-2 rounded-full bg-primary" />
                      {skill}
                    </div>
                  ))}
                </div>
              </motion.div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
