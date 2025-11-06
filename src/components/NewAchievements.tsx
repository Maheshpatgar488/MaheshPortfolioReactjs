import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { Award, TrendingUp, Users } from "lucide-react";

const NewAchievements = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const achievements = [
    {
      icon: Award,
      title: "2.7 Years of Professional Experience",
      description:
        "Worked with leading companies including Meliorate Technology, Icampusbuddy, and Tanush Solutions, delivering high-quality web applications.",
    },
    {
      icon: TrendingUp,
      title: "Performance Optimization Expert",
      description:
        "Improved website performance scores by 25% through font optimization, image compression, and design refinements.",
    },
    {
      icon: Users,
      title: "Lead Capture Specialist",
      description:
        "Increased lead capture by 20% through effective contact form implementation and user experience optimization.",
    },
  ];

  return (
    <section id="achievements" className="py-20" ref={ref}>
      <div className="container mx-auto px-6">
        {/* Section Heading */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            <span className="text-primary">Achievements</span>
          </h2>
          <p className="text-muted-foreground text-lg">
            Highlights of dedication and growth
          </p>
        </motion.div>

        {/* Achievement Cards */}
        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {achievements.map((achievement, index) => (
            <motion.div
              key={achievement.title}
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              className="bg-card border border-border rounded-xl p-8 hover:border-primary transition-all duration-300"
            >
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mb-6">
                <achievement.icon className="w-8 h-8 text-primary" />
              </div>
              <h3 className="text-xl font-bold mb-3">{achievement.title}</h3>
              {/* 👇 Added text-justify for mobile, text-left for larger screens */}
              <p className="text-muted-foreground text-justify md:text-justify">
                {achievement.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default NewAchievements;
