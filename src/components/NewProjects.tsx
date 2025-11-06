import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { ExternalLink } from "lucide-react";
import { Button } from "./ui/button";
import grocifystoreimage from "../assets/grocifystoreimage.png";
import foodvillaeimage from "../assets/foodvillaeimage.png";
import ecommfoodimage from "../assets/ecommfoodimage.png";

interface Project {
  title: string;
  category: string;
  description: string;
  tech: string[];
  image: string;
  livedemo?: string;
}

const NewProjects: React.FC = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const projects: Project[] = [
    {
      title: "Ecomm-Food-Stores",
      category: "Frontend",
      description:
        "Developed a responsive E-commerce food store with Home, Contact, and Products pages. Integrated EmailJS for contact form submissions and full cart functionality.",
      tech: ["HTML", "CSS", "JavaScript", "Bootstrap", "EmailJS"],
      image: ecommfoodimage,
      livedemo: "https://maheshpatgar488.github.io/Ecomm-Food-Stores/",
    },
    {
      title: "Food-Villae",
      category: "Full Stack",
      description:
        "Built a responsive food store web app with product APIs, secure authentication, protected routes, and a shopping cart with local storage.",
      tech: ["React.js", "Vite", "EmailJS", "REST APIs"],
      image: foodvillaeimage,
      livedemo: "https://food-villae.vercel.app/",
    },
    {
      title: "Grocify Stores",
      category: "Frontend (React)",
      description:
        "A modern grocery e-commerce platform built using React.js and Tailwind CSS. Integrated App.getform.io for form handling and smooth UI.",
      tech: ["React.js", "Tailwind CSS", "Vite", "App.getform.io"],
      image: grocifystoreimage,
      livedemo: "https://grocify-stores.vercel.app/",
    },
  ];

  return (
    <section id="projects" className="py-20 bg-secondary/30" ref={ref}>
      <div className="container mx-auto px-6">
        {/* Section Heading */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            <span className="text-primary">Projects</span>
          </h2>
          <p className="text-muted-foreground text-lg">
            My Tech Stack in Action
          </p>
        </motion.div>

        {/* Project Cards */}
        <div className="grid md:grid-cols-2 gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="bg-card border border-border rounded-xl overflow-hidden hover:border-primary transition-all duration-300 group"
            >
              {/* Project Image */}
              <div className="h-56 w-full overflow-hidden">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-500"
                />
              </div>

              {/* Card Content */}
              <div className="p-6">
                <div className="mb-3">
                  <span className="text-xs font-semibold text-primary bg-primary/10 px-3 py-1 rounded-full">
                    {project.category}
                  </span>
                </div>
                <h3 className="text-xl font-bold mb-3">{project.title}</h3>
                {/* 👇 Added text-justify for mobile */}
                <p className="text-muted-foreground mb-4 text-sm text-justify md:text-left">
                  {project.description}
                </p>

                {/* Tech Stack */}
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.tech.map((tech) => (
                    <span
                      key={tech}
                      className="text-xs px-2 py-1 bg-secondary border border-border rounded"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                {/* Buttons */}
                {project.livedemo && (
                  <Button
                    size="sm"
                    className="w-full bg-primary text-white hover:bg-primary/90 transition-all duration-300"
                    asChild
                  >
                    <a
                      href={project.livedemo}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <ExternalLink className="w-4 h-4 mr-2" />
                      Live Demo
                    </a>
                  </Button>
                )}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default NewProjects;
