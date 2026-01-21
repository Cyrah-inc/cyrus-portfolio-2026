import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { Briefcase, TrendingUp, Users, Zap } from "lucide-react";

const experiences = [
  {
    role: "Full Stack Developer",
    company: "Freelance",
    period: "Jan 2017 – Present",
    type: "Self-Employed",
    description: "Developing responsive websites and mobile applications for clients across various industries.",
    achievements: [
      "Increased client sales by 15% through e-commerce enhancements",
      "Built full-stack solutions using React, Django, and MySQL",
      "Trained and customized AI Models including RAG systems",
      "Managed full project lifecycles from concept to delivery",
    ],
    metrics: { icon: TrendingUp, value: "+15%", label: "Sales Growth" },
  },
  {
    role: "Software Engineer | AI Trainer",
    company: "Outlier / Handshake AI",
    period: "Jan 2023 – Present",
    type: "Remote",
    description: "Training AI-based data models and integrating AI with data analytics platforms.",
    achievements: [
      "Improved AI model accuracy and processing speed",
      "Integrated AI models with data analytics platforms",
      "Enhanced data processing pipelines by 15%",
      "Reduced operational costs through optimization",
    ],
    metrics: { icon: Zap, value: "+15%", label: "Performance" },
  },
  {
    role: "ICT Lecturer | Web Development",
    company: "Thika Technical Training Institute",
    period: "Mar 2023 – Jul 2024",
    type: "Full-time",
    description: "Teaching web development courses and mentoring students pursuing technical ICT education.",
    achievements: [
      "Taught HTML, CSS, JavaScript, and PHP",
      "Designed practical curriculum for responsive websites",
      "Mentored students in hands-on development skills",
      "Kept materials updated with industry best practices",
    ],
    metrics: { icon: Users, value: "100+", label: "Students Mentored" },
  },
  {
    role: "Software Developer",
    company: "Muva Technologies LTD",
    period: "May 2022 – Jan 2023",
    type: "Full-time",
    description: "Led AI training pipelines and cross-platform mobile development.",
    achievements: [
      "Led team of 4 Software Engineers",
      "Improved AI model accuracy by 30%",
      "Developed cross-platform mobile apps with React Native",
      "Built comprehensive e-commerce platforms",
    ],
    metrics: { icon: TrendingUp, value: "+30%", label: "AI Accuracy" },
  },
  {
    role: "Intern Developer",
    company: "Simba Technology Limited",
    period: "May 2019 – Feb 2020",
    type: "Internship",
    description: "Gained certification as UI Path Automation Developer and contributed to FinTech projects.",
    achievements: [
      "Certified as UI Path Automation Developer",
      "Deployed automation systems for Prime Bank",
      "Reduced account creation times significantly",
      "Gained FinTech experience on Finacle platform",
    ],
    metrics: { icon: Briefcase, value: "FinTech", label: "Expertise" },
  },
];

export const Experience = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="experience" className="py-24">
      <div className="container mx-auto px-6">
        <motion.div
          ref={ref}
          className="max-w-4xl mx-auto"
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
              My professional journey
            </motion.p>
            <motion.h2
              className="section-heading"
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.1 }}
            >
              Work <span className="gradient-text">Experience</span>
            </motion.h2>
          </div>

          {/* Timeline */}
          <div className="relative">
            {/* Vertical Line */}
            <div className="absolute left-0 md:left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-primary via-accent to-primary/20 transform md:-translate-x-1/2" />

            {experiences.map((exp, index) => (
              <motion.div
                key={`${exp.company}-${exp.role}`}
                className={`relative mb-12 last:mb-0 ${
                  index % 2 === 0 ? "md:pr-12 md:text-right md:ml-0 md:mr-auto md:w-1/2" : "md:pl-12 md:ml-auto md:w-1/2"
                } pl-8 md:pl-0`}
                initial={{ opacity: 0, x: index % 2 === 0 ? -40 : 40 }}
                animate={isInView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.2 + index * 0.15 }}
              >
                {/* Timeline Dot */}
                <div className={`absolute top-6 w-4 h-4 rounded-full bg-primary border-4 border-background shadow-lg z-10 ${
                  index % 2 === 0 ? "left-0 md:-right-2 md:left-auto" : "left-0 md:-left-2"
                } -translate-x-1/2 md:translate-x-0`} />

                {/* Card */}
                <div className="glass-card p-6 rounded-2xl border border-border/50 hover:border-primary/30 transition-all duration-300 group hover:shadow-lg">
                  {/* Header */}
                  <div className={`flex flex-col ${index % 2 === 0 ? "md:items-end" : "md:items-start"} mb-4`}>
                    <span className="text-xs font-medium text-primary bg-primary/10 px-3 py-1 rounded-full mb-2">
                      {exp.period}
                    </span>
                    <h3 className="text-xl font-bold text-foreground group-hover:text-primary transition-colors">
                      {exp.role}
                    </h3>
                    <p className="text-muted-foreground">{exp.company} • {exp.type}</p>
                  </div>

                  {/* Description */}
                  <p className={`text-sm text-muted-foreground mb-4 ${index % 2 === 0 ? "md:text-right" : ""}`}>
                    {exp.description}
                  </p>

                  {/* Achievements */}
                  <ul className={`space-y-2 mb-4 ${index % 2 === 0 ? "md:text-right" : ""}`}>
                    {exp.achievements.slice(0, 3).map((achievement, i) => (
                      <li key={i} className="text-sm text-foreground flex items-start gap-2">
                        <span className={`text-primary mt-1 ${index % 2 === 0 ? "md:order-2" : ""}`}>→</span>
                        <span>{achievement}</span>
                      </li>
                    ))}
                  </ul>

                  {/* Metric Badge */}
                  <div className={`inline-flex items-center gap-2 px-3 py-2 rounded-lg bg-primary/10 ${index % 2 === 0 ? "md:ml-auto" : ""}`}>
                    <exp.metrics.icon className="w-4 h-4 text-primary" />
                    <span className="font-bold text-primary">{exp.metrics.value}</span>
                    <span className="text-xs text-muted-foreground">{exp.metrics.label}</span>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};
