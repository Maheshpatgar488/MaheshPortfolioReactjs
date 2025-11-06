import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { GraduationCap, Code2, Lightbulb } from "lucide-react";

const NewAbout = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const traits = [
    { icon: Code2, label: "Problem Solver" },
    { icon: Lightbulb, label: "Creative Thinker" },
    { icon: GraduationCap, label: "Quick Learner" },
  ];

  return (
    <section id="about" className="py-20 bg-secondary/30" ref={ref}>
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            About <span className="text-primary">Me</span>
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-6 mb-12">
          {traits.map((trait, index) => (
            <motion.div
              key={trait.label}
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="bg-card border border-border rounded-xl p-6 text-center hover:border-primary transition-colors"
            >
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <trait.icon className="w-8 h-8 text-primary" />
              </div>
              <h3 className="text-xl font-semibold">{trait.label}</h3>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="max-w-3xl mx-auto text-justify text-xs md:text-3xl font-bold bg-card border border-border rounded-xl p-8 md:text-justify"
        >
          <p
            className="
    text-justify md:text-justify
    text-sm sm:text-base md:text-lg lg:text-xl
    text-muted-foreground leading-relaxed
    mb-6 max-w-4xl mx-auto px-4 sm:px-6
  "
          >
            Passionate <span className="text-primary font-semibold">Frontend Developer</span> with{" "}
            <span className="text-primary font-semibold">2.7 years of experience</span> building
            responsive and high-performance web applications using{" "}
            <span className="font-medium">React.js</span>,{" "}
            <span className="font-medium">Vite</span>,{" "}
            <span className="font-medium">Angular</span>, and{" "}
            <span className="font-medium">Tailwind CSS</span>. Experienced in{" "}
            <span className="font-medium">JavaScript (ES6+)</span>,{" "}
            <span className="font-medium">REST APIs</span>, and{" "}
            <span className="font-medium">UI/UX optimization</span> for seamless user experiences.
          </p>


          <p
            className="
    text-justify md:text-justify
    text-sm sm:text-base md:text-lg lg:text-xl
    text-muted-foreground leading-relaxed
    max-w-4xl mx-auto px-4 sm:px-6
  "
          >
            Skilled in <span className="font-medium">backend technologies</span> such as{" "}
            <span className="font-medium">Node.js</span>,{" "}
            <span className="font-medium">Express</span>, and{" "}
            <span className="font-medium">MySQL</span>. Proficient with{" "}
            <span className="text-primary font-semibold">AI-assisted development tools</span> like{" "}
            <span className="font-medium">GitHub Copilot</span> and the{" "}
            <span className="font-medium">OpenAI API</span>. Passionate about crafting{" "}
            <span className="font-medium">seamless digital experiences</span> and solving
            complex problems through{" "}
            <span className="font-medium">clean, efficient, and scalable code</span>.
          </p>


        </motion.div>
      </div>
    </section>
  );
};

export default NewAbout;
