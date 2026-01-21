import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Download, Mail, Eye } from "lucide-react";

const techIcons = [
  { name: "React", icon: "⚛️", delay: 0 },
  { name: "Python", icon: "🐍", delay: 0.2 },
  { name: "AI", icon: "🤖", delay: 0.4 },
  { name: "TensorFlow", icon: "🧠", delay: 0.6 },
  { name: "Django", icon: "🎸", delay: 0.8 },
];

const roles = [
  "Software Engineer",
  "AI Developer",
  "Full-Stack Builder",
  "Tech Educator",
];

export const Hero = () => {
  const scrollToProjects = () => {
    document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" });
  };

  const scrollToContact = () => {
    document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center hero-gradient overflow-hidden">
      {/* Animated background elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-20 left-10 w-72 h-72 bg-primary/10 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-accent/10 rounded-full blur-3xl animate-pulse" style={{ animationDelay: "1s" }} />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-neon-purple/5 rounded-full blur-3xl" />
      </div>

      {/* Floating tech icons */}
      {techIcons.map((tech, index) => (
        <motion.div
          key={tech.name}
          className="absolute text-4xl md:text-5xl opacity-20 dark:opacity-30"
          style={{
            top: `${20 + (index * 15)}%`,
            left: index % 2 === 0 ? `${5 + (index * 3)}%` : `${85 - (index * 3)}%`,
          }}
          initial={{ opacity: 0, y: 50 }}
          animate={{
            opacity: 0.3,
            y: [0, -20, 0],
          }}
          transition={{
            opacity: { delay: tech.delay, duration: 0.5 },
            y: { delay: tech.delay + 1, duration: 4, repeat: Infinity, ease: "easeInOut" }
          }}
        >
          {tech.icon}
        </motion.div>
      ))}

      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          {/* Greeting */}
          <motion.p
            className="text-primary font-medium text-lg mb-4"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            Hello, I'm
          </motion.p>

          {/* Name */}
          <motion.h1
            className="text-5xl md:text-7xl lg:text-8xl font-bold mb-6"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <span className="text-foreground">Cyrus </span>
            <span className="gradient-text">Mugweru</span>
          </motion.h1>

          {/* Animated roles */}
          <motion.div
            className="flex flex-wrap justify-center gap-2 md:gap-4 mb-8"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            {roles.map((role, index) => (
              <motion.span
                key={role}
                className="px-4 py-2 rounded-full glass-card text-sm md:text-base font-medium text-foreground border border-primary/30"
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.4, delay: 0.3 + index * 0.1 }}
                whileHover={{ scale: 1.05, borderColor: "hsl(var(--primary))" }}
              >
                {role}
              </motion.span>
            ))}
          </motion.div>

          {/* Bio */}
          <motion.p
            className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto mb-10 leading-relaxed"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            8+ years crafting scalable AI models, full-stack applications, and
            teaching the next generation of developers. I build powerful systems
            that speak human.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            className="flex flex-wrap justify-center gap-4"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.5 }}
          >
            <Button
              size="lg"
              onClick={scrollToProjects}
              className="bg-primary hover:bg-primary/90 text-primary-foreground px-8 py-6 text-lg rounded-xl glow-effect transition-all duration-300 hover:scale-105"
            >
              <Eye className="mr-2 h-5 w-5" />
              View Projects
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="border-primary/50 hover:bg-primary/10 text-foreground px-8 py-6 text-lg rounded-xl transition-all duration-300 hover:scale-105"
            >
              <Download className="mr-2 h-5 w-5" />
              Download CV
            </Button>
            <Button
              size="lg"
              onClick={scrollToContact}
              className="bg-accent hover:bg-accent/90 text-accent-foreground px-8 py-6 text-lg rounded-xl transition-all duration-300 hover:scale-105"
            >
              <Mail className="mr-2 h-5 w-5" />
              Hire Me
            </Button>
          </motion.div>
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1, y: [0, 10, 0] }}
        transition={{
          opacity: { delay: 1, duration: 0.5 },
          y: { delay: 1.5, duration: 1.5, repeat: Infinity }
        }}
      >
        <div className="w-6 h-10 border-2 border-primary/50 rounded-full flex justify-center pt-2">
          <div className="w-1.5 h-3 bg-primary rounded-full animate-bounce" />
        </div>
      </motion.div>
    </section>
  );
};
