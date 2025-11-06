import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { Code, Server, Database, Wrench } from "lucide-react";

const NewSkills = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const stats = [
    { label: "Learning Hours", value: "2000+" },
    { label: "Projects Built", value: "10+" },
    { label: "Technologies", value: "15+" },
    { label: "Experience", value: "2.7 Yrs" },
  ];

  const skillCategories = [
    {
      icon: Code,
      title: "Frontend Technologies",
      description: "Crafting modern, responsive user interfaces",
      skills: ["React.js", "Angular", "HTML5", "CSS3", "Tailwind CSS", "Bootstrap", "JavaScript", "TypeScript"],
    },
    {
      icon: Server,
      title: "Backend Technologies",
      description: "Building scalable backend systems",
      skills: ["Node.js", "Express.js", "REST APIs", "Django"],
    },
    {
      icon: Database,
      title: "Database & Tools",
      description: "Data management and version control",
      skills: ["MySQL", "Git", "GitHub", "Postman"],
    },
    {
      icon: Wrench,
      title: "AI & Development Tools",
      description: "Modern development workflow",
      skills: ["GitHub Copilot", "ChatGPT", "OpenAI API", "AI-assisted Development"],
    },
  ];

  return (
    <section id="skills" className="py-20" ref={ref}>
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Tools & <span className="text-primary">Skills</span>
          </h2>
          <p className="text-muted-foreground text-lg">Consistent learner. Passionate tech explorer.</p>
        </motion.div>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-16">
          {stats.map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={isInView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="bg-card border border-border rounded-xl p-6 text-center hover:border-primary transition-colors"
            >
              <h3 className="text-3xl md:text-4xl font-bold text-primary mb-2">{stat.value}</h3>
              <p className="text-muted-foreground">{stat.label}</p>
            </motion.div>
          ))}
        </div>

        {/* Skills Categories */}
        <div className="grid md:grid-cols-2 gap-6">
          {skillCategories.map((category, index) => (
            <motion.div
              key={category.title}
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.4 + index * 0.1 }}
              className="bg-card border border-border rounded-xl p-6 hover:border-primary transition-all duration-300"
            >
              <div className="flex items-start gap-4 mb-4">
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
                  <category.icon className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <h3 className="text-xl font-bold mb-1">{category.title}</h3>
                  <p className="text-sm text-muted-foreground">{category.description}</p>
                </div>
              </div>
              <div className="flex flex-wrap gap-2">
                {category.skills.map((skill) => (
                  <span
                    key={skill}
                    className="px-3 py-1 bg-secondary border border-border rounded-full text-sm text-foreground hover:border-primary transition-colors"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default NewSkills;
