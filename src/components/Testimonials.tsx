import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef, useState, useEffect } from "react";
import { Quote, ChevronLeft, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";

const testimonials = [
  {
    quote: "Cyrus delivered an exceptional e-commerce platform that exceeded our expectations. His attention to detail and ability to translate complex requirements into elegant solutions is remarkable.",
    author: "Evans Ndegwa",
    role: "Co-Founder, Muva Technologies LTD",
    avatar: "EN",
  },
  {
    quote: "Working with Cyrus on our AI training pipeline was transformative. His deep understanding of both AI and software engineering helped us achieve a 30% improvement in model accuracy.",
    author: "Delvin Mwangi",
    role: "Senior Developer, Muva Technologies",
    avatar: "DM",
  },
  {
    quote: "As an educator myself, I'm impressed by Cyrus's ability to mentor and guide students. His curriculum design and teaching methods have helped many students launch successful tech careers.",
    author: "Sarah Kane",
    role: "Senior Developer, KwetuHub School of Code",
    avatar: "SK",
  },
  {
    quote: "The RAG model Cyrus built for our Botanic Garden has revolutionized how visitors interact with our collection. His innovative approach to AI applications is truly impressive.",
    author: "Prof. Jared Onyancha",
    role: "HOD R&D, Mount Kenya University",
    avatar: "JO",
  },
];

export const Testimonials = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [current, setCurrent] = useState(0);

  const next = () => setCurrent((prev) => (prev + 1) % testimonials.length);
  const prev = () => setCurrent((prev) => (prev - 1 + testimonials.length) % testimonials.length);

  useEffect(() => {
    const timer = setInterval(next, 6000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="py-24">
      <div className="container mx-auto px-6">
        <motion.div
          ref={ref}
          className="max-w-4xl mx-auto"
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
              What people say
            </motion.p>
            <motion.h2
              className="section-heading"
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.1 }}
            >
              Client & Peer <span className="gradient-text">Testimonials</span>
            </motion.h2>
          </div>

          {/* Testimonial Slider */}
          <motion.div
            className="relative"
            initial={{ opacity: 0, y: 40 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <div className="glass-card rounded-3xl border border-border/50 p-8 md:p-12 text-center relative overflow-hidden">
              {/* Quote Icon */}
              <Quote className="w-12 h-12 text-primary/20 mx-auto mb-6" />

              {/* Quote */}
              <motion.p
                key={current}
                className="text-lg md:text-xl text-foreground leading-relaxed mb-8 max-w-2xl mx-auto"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.4 }}
              >
                "{testimonials[current].quote}"
              </motion.p>

              {/* Author */}
              <motion.div
                key={`author-${current}`}
                className="flex items-center justify-center gap-4"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.4, delay: 0.2 }}
              >
                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center text-primary-foreground font-bold">
                  {testimonials[current].avatar}
                </div>
                <div className="text-left">
                  <p className="font-semibold text-foreground">{testimonials[current].author}</p>
                  <p className="text-sm text-muted-foreground">{testimonials[current].role}</p>
                </div>
              </motion.div>

              {/* Navigation */}
              <div className="flex justify-center gap-4 mt-8">
                <Button
                  variant="outline"
                  size="icon"
                  onClick={prev}
                  className="rounded-full border-primary/30 hover:bg-primary/10"
                >
                  <ChevronLeft className="w-5 h-5" />
                </Button>
                <div className="flex items-center gap-2">
                  {testimonials.map((_, index) => (
                    <button
                      key={index}
                      onClick={() => setCurrent(index)}
                      className={`w-2 h-2 rounded-full transition-all duration-300 ${
                        index === current ? "w-6 bg-primary" : "bg-primary/30"
                      }`}
                    />
                  ))}
                </div>
                <Button
                  variant="outline"
                  size="icon"
                  onClick={next}
                  className="rounded-full border-primary/30 hover:bg-primary/10"
                >
                  <ChevronRight className="w-5 h-5" />
                </Button>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};
