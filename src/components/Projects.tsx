import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { ExternalLink, Github, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

const projects = [
  {
    title: "AI RAG Model for MKU Botanic Garden",
    category: "Artificial Intelligence",
    problem: "Lack of accessible, intelligent information system for botanical garden visitors and researchers.",
    solution: "Developed a Retrieval-Augmented Generation (RAG) model that provides accurate, context-aware responses about plant species, conservation efforts, and botanical research.",
    tech: ["Python", "TensorFlow", "LangChain", "Vector DB", "Flask"],
    impact: "Enhanced visitor engagement and research accessibility",
    color: "from-purple-500 to-pink-500",
  },
  {
    title: "PharmaLens AI Application",
    category: "Healthcare AI",
    problem: "Difficulty in quick pharmaceutical information retrieval and drug interaction checking.",
    solution: "Built an AI-powered mobile application for pharmaceutical professionals to quickly access drug information, check interactions, and get AI-driven recommendations.",
    tech: ["React Native", "TensorFlow", "Python", "REST APIs"],
    impact: "Streamlined pharmaceutical decision-making process",
    color: "from-cyan-500 to-blue-500",
  },
  {
    title: "Full-Stack E-commerce Platform",
    category: "Web Development",
    problem: "Clients needed modern, scalable online stores to increase digital sales.",
    solution: "Developed multiple custom e-commerce solutions with integrated payment systems, inventory management, and responsive designs optimized for conversion.",
    tech: ["React", "Django", "MySQL", "Stripe API", "Tailwind"],
    impact: "15% increase in client sales through e-commerce enhancements",
    color: "from-green-500 to-emerald-500",
  },
  {
    title: "Cross-Platform Mobile Apps",
    category: "Mobile Development",
    problem: "Businesses needed mobile presence without maintaining separate iOS and Android codebases.",
    solution: "Built cross-platform mobile applications using React Native, ensuring native-like performance and seamless user experiences across both platforms.",
    tech: ["React Native", "JavaScript", "REST APIs", "Firebase"],
    impact: "50% reduction in development time vs native development",
    color: "from-orange-500 to-red-500",
  },
  {
    title: "AI Data Analytics Pipeline",
    category: "Data Engineering",
    problem: "Large-scale data processing was slow and inefficient for AI training workflows.",
    solution: "Designed and implemented optimized data pipelines that streamline data annotation, processing, and model training workflows for enterprise AI systems.",
    tech: ["Python", "TensorFlow", "SQL", "Data Annotation Tools"],
    impact: "15% improvement in system performance, reduced operational costs",
    color: "from-indigo-500 to-violet-500",
  },
  {
    title: "Prime Bank Automation System",
    category: "FinTech Automation",
    problem: "Manual account creation processes were time-consuming and error-prone.",
    solution: "Implemented UI Path automation systems to streamline account creation and banking workflows, reducing manual intervention and human errors.",
    tech: ["UI Path", "Python", "Finacle", "Process Automation"],
    impact: "Significant reduction in account creation time and errors",
    color: "from-teal-500 to-cyan-500",
  },
];

export const Projects = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="projects" className="py-24 bg-secondary/30">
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
              My work speaks for itself
            </motion.p>
            <motion.h2
              className="section-heading"
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.1 }}
            >
              Featured <span className="gradient-text">Projects</span>
            </motion.h2>
            <motion.p
              className="section-subheading mx-auto mt-4"
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.2 }}
            >
              From AI-powered applications to full-stack platforms, here's a selection of projects 
              that showcase my technical expertise and problem-solving approach.
            </motion.p>
          </div>

          {/* Projects Grid */}
          <div className="grid md:grid-cols-2 gap-8">
            {projects.map((project, index) => (
              <motion.div
                key={project.title}
                className="glass-card rounded-2xl border border-border/50 overflow-hidden group hover:border-primary/30 transition-all duration-300"
                initial={{ opacity: 0, y: 40 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: 0.3 + index * 0.1 }}
                whileHover={{ y: -5 }}
              >
                {/* Card Header with Gradient */}
                <div className={`h-2 bg-gradient-to-r ${project.color}`} />
                
                <div className="p-6">
                  {/* Category Badge */}
                  <span className={`inline-block px-3 py-1 rounded-full text-xs font-medium bg-gradient-to-r ${project.color} text-white mb-4`}>
                    {project.category}
                  </span>

                  {/* Title */}
                  <h3 className="text-xl font-bold text-foreground mb-4 group-hover:text-primary transition-colors">
                    {project.title}
                  </h3>

                  {/* Problem → Solution */}
                  <div className="space-y-3 mb-4">
                    <div>
                      <p className="text-sm font-medium text-primary mb-1">Problem</p>
                      <p className="text-sm text-muted-foreground">{project.problem}</p>
                    </div>
                    <div>
                      <p className="text-sm font-medium text-accent mb-1">Solution</p>
                      <p className="text-sm text-muted-foreground">{project.solution}</p>
                    </div>
                  </div>

                  {/* Tech Stack */}
                  <div className="flex flex-wrap gap-2 mb-4">
                    {project.tech.map((tech) => (
                      <span
                        key={tech}
                        className="px-2 py-1 text-xs rounded-md bg-secondary text-secondary-foreground"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  {/* Impact */}
                  <div className="flex items-center gap-2 text-sm text-muted-foreground border-t border-border/50 pt-4">
                    <ArrowRight className="w-4 h-4 text-primary" />
                    <span className="font-medium text-foreground">{project.impact}</span>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          {/* View More CTA */}
          <motion.div
            className="text-center mt-12"
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.8 }}
          >
            <Button
              variant="outline"
              size="lg"
              className="border-primary/50 hover:bg-primary/10 text-foreground px-8 py-6 rounded-xl transition-all duration-300 hover:scale-105"
            >
              <Github className="mr-2 h-5 w-5" />
              View More on GitHub
              <ExternalLink className="ml-2 h-4 w-4" />
            </Button>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};
