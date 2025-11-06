import React from "react";
import { motion } from "framer-motion";
import { FileText } from "lucide-react";
import { Button } from "./ui/button";
import { Link } from "react-router-dom";

const ResumeSection = () => {
  return (
    <section id="resume" className="py-20 bg-secondary/30">
      <div className="container mx-auto px-6 text-center">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-4xl md:text-5xl font-bold mb-6"
        >
          <span className="text-primary">Resume</span>
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="text-muted-foreground mb-8 max-w-2xl mx-auto"
        >
          Download my resume to explore my experience, projects, and technical expertise in detail.
        </motion.p>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.3 }}
        >
          <Button
            asChild
            size="lg"
            className="bg-primary text-white hover:bg-primary/90 transition-all duration-300"
          >
            <Link
              to="https://drive.google.com/file/d/1yYADT4DiKjzF9Rf1XcPwHELNBzfnG3qt/view?usp=sharing"
              target="_blank"
              rel="noopener noreferrer"
            >
              <FileText className="w-5 h-5 mr-2 inline" />
              View Resume
            </Link>
          </Button>
        </motion.div>
      </div>
    </section>
  );
};

export default ResumeSection;
