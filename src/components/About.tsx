import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { Code2, Brain, GraduationCap, Rocket } from "lucide-react";

const highlights = [
  {
    icon: Code2,
    title: "Full-Stack Expert",
    description: "Building scalable web and mobile apps with React, Django, and modern frameworks",
  },
  {
    icon: Brain,
    title: "AI Pioneer",
    description: "Training AI models, developing RAG systems, and implementing ML solutions",
  },
  {
    icon: GraduationCap,
    title: "Tech Educator",
    description: "ICT Lecturer mentoring the next generation of developers",
  },
  {
    icon: Rocket,
    title: "Innovation Driven",
    description: "Delivering solutions that improve accuracy, efficiency, and user experiences",
  },
];

const timeline = [
  { year: "2017", event: "Started Freelance Development" },
  { year: "2019", event: "Simba Technology Internship" },
  { year: "2021", event: "B.Sc. Business IT - Second Class Honors" },
  { year: "2022", event: "Software Developer at Muva Technologies" },
  { year: "2023", event: "AI Trainer at Outlier / ICT Lecturer" },
  { year: "2025", event: "Postgraduate Diploma - Technical Education" },
];

export const About = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="about" className="py-24 bg-secondary/30">
      <div className="container mx-auto px-6">
        <motion.div
          ref={ref}
          className="max-w-6xl mx-auto"
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 0.6 }}
        >
          {/* Section Header */}
          <div className="text-center mb-16">
            <motion.p
              className="text-primary font-medium mb-2"
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5 }}
            >
              Get to know me
            </motion.p>
            <motion.h2
              className="section-heading"
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.1 }}
            >
              About <span className="gradient-text">Me</span>
            </motion.h2>
          </div>

          {/* Main Content */}
          <div className="grid lg:grid-cols-2 gap-12 mb-16">
            {/* Narrative */}
            <motion.div
              initial={{ opacity: 0, x: -40 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <h3 className="text-2xl font-semibold mb-6 text-foreground">
                Building the Future, One Line of Code at a Time
              </h3>
              <div className="space-y-4 text-muted-foreground leading-relaxed">
                <p>
                  With over <span className="text-primary font-medium">8 years of professional experience</span>,
                  I've dedicated my career to creating software that makes a real impact. From training
                  AI models that improve accuracy by 30% to building e-commerce platforms that boost
                  client sales by 15%, I focus on delivering measurable results.
                </p>
                <p>
                  My expertise spans the full technology stack—from crafting responsive React frontends
                  to building robust Django backends, from training TensorFlow models to implementing
                  RAG systems. I've worked with startups, educational institutions, and tech companies
                  across Kenya.
                </p>
                <p>
                  As an ICT Lecturer at Thika Technical Training Institute, I don't just build
                  software—I <span className="text-primary font-medium">cultivate the next generation
                    of tech professionals</span>. Teaching web development has made me a better engineer,
                  forcing me to understand concepts deeply enough to explain them simply.
                </p>
                <p className="italic border-l-4 border-primary pl-4 py-2 bg-primary/5 rounded-r-lg">
                  "I believe in building scalable, human-centered software that solves real problems.
                  Code should be elegant, maintainable, and purposeful."
                </p>
              </div>
            </motion.div>

            {/* Timeline */}
            <motion.div
              initial={{ opacity: 0, x: 40 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.3 }}
            >
              <h3 className="text-2xl font-semibold mb-6 text-foreground">Career Journey</h3>
              <div className="relative pl-8">
                <div className="absolute left-0 top-2 bottom-2 w-0.5 bg-gradient-to-b from-primary via-accent to-primary/20" />
                {timeline.map((item, index) => (
                  <motion.div
                    key={item.year}
                    className="relative mb-6 last:mb-0"
                    initial={{ opacity: 0, x: 20 }}
                    animate={isInView ? { opacity: 1, x: 0 } : {}}
                    transition={{ duration: 0.4, delay: 0.4 + index * 0.1 }}
                  >
                    <div className="absolute -left-8 top-1 w-4 h-4 rounded-full bg-primary border-4 border-background" />
                    <div className="glass-card p-4 rounded-lg border border-border/50 hover:border-primary/50 transition-colors">
                      <span className="text-primary font-bold text-lg">{item.year}</span>
                      <p className="text-foreground mt-1">{item.event}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>

          {/* Highlight Cards */}
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {highlights.map((item, index) => (
              <motion.div
                key={item.title}
                className="glass-card p-6 rounded-xl border border-border/50 hover:border-primary/50 transition-all duration-300 hover:shadow-lg group"
                initial={{ opacity: 0, y: 30 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: 0.5 + index * 0.1 }}
                whileHover={{ y: -5 }}
              >
                <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors">
                  <item.icon className="w-6 h-6 text-primary" />
                </div>
                <h4 className="font-semibold text-foreground mb-2">{item.title}</h4>
                <p className="text-sm text-muted-foreground">{item.description}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};
