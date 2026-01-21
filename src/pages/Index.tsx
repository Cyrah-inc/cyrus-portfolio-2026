import { useEffect } from "react";
import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { About } from "@/components/About";
import { Stats } from "@/components/Stats";
import { Skills } from "@/components/Skills";
import { Projects } from "@/components/Projects";
import { Experience } from "@/components/Experience";
import { Education } from "@/components/Education";
import { Testimonials } from "@/components/Testimonials";
import { Contact } from "@/components/Contact";
import { Footer } from "@/components/Footer";

const Index = () => {
  useEffect(() => {
    // Update document title and meta tags for SEO
    document.title = "Cyrus Mugweru Gitau | Software Engineer & AI Developer | Kenya";
    
    // Update meta description
    const metaDescription = document.querySelector('meta[name="description"]');
    if (metaDescription) {
      metaDescription.setAttribute("content", "Experienced Software Engineer specializing in AI development, full-stack web and mobile applications. 6+ years building scalable solutions. Based in Kenya.");
    } else {
      const meta = document.createElement("meta");
      meta.name = "description";
      meta.content = "Experienced Software Engineer specializing in AI development, full-stack web and mobile applications. 6+ years building scalable solutions. Based in Kenya.";
      document.head.appendChild(meta);
    }
  }, []);

  return (
    <main className="min-h-screen bg-background">
      <Navbar />
      <Hero />
      <About />
      <Stats />
      <Skills />
      <Projects />
      <Experience />
      <Education />
      <Testimonials />
      <Contact />
      <Footer />
    </main>
  );
};

export default Index;
