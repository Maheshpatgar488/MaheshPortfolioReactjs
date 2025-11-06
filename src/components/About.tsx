import { Briefcase } from "lucide-react";
import laptopImage from "@/assets/laptop.jpg";

const About = () => {
  const experiences = [
    {
      period: "11/6/2021 to Till Now",
      title: "Website and Graphic Designer",
      company: "R5 Design Hub",
      description:
        "Creating the design and layout of a website or web pages. A Graphic design is a craft where professionals create visual content to communicate messages. By applying visual hierarchy and page layout techniques, designers use typography and pictures to meet users' specific needs and focus on the logic of displaying elements in interactive designs, to optimize the user experience.",
    },
    {
      period: "06/11/2020 to 28/05/2021",
      title: "Website Designer",
      company: "Greenreef PVT LTD",
      description:
        "WordPress developers design and implement websites for companies using the WordPress creation tool. Creating the design and layout of a website or web pages. It can mean working on a brand new website or updating an already existing site.",
    },
    {
      period: "18/10/2019 to 10/03/2020",
      title: "Graphic Designer",
      company: "Blue Parrot Studio",
      description:
        "Advertising Campaigns, Fashion, Image Editing. Visual hierarchy and page layout techniques, designers use typography and pictures to meet users' specific needs and focus on the logic of displaying elements in interactive designs, to optimize the user experience.",
    },
  ];

  const skills = [
    { name: "HTML5", percentage: 96 },
    { name: "CSS", percentage: 92 },
    { name: "Javascript", percentage: 72 },
    { name: "WordPress", percentage: 80 },
    { name: "Photoshop", percentage: 86 },
    { name: "Illustrator", percentage: 82 },
    { name: "Coreldraw", percentage: 78 },
  ];

  return (
    <section id="about" className="min-h-screen py-20 ml-20 bg-background">
      <div className="container mx-auto px-8">
        <div className="text-center mb-16">
          <h2 className="text-5xl font-bold mb-4">About Me</h2>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 mb-20">
          <div className="space-y-6">
            <h3 className="text-3xl font-bold">My Name Is Ashish Tarale</h3>
            <h4 className="text-xl text-primary font-semibold">
              I Am Available For Website & Graphic Design Projects
            </h4>
            <p className="text-muted-foreground leading-relaxed">
              Born in 2000, Living in Malad, Mumbai. We provide on-screen design for websites, 
              as well as front-end implementation. We will continue to pursue a wide range of 
              expressions and better code by pursuing our "likes".
            </p>

            <div className="pt-8 border-t border-border">
              <h4 className="text-2xl font-bold mb-8">Experience</h4>
              <div className="space-y-8">
                {experiences.map((exp, index) => (
                  <div key={index} className="relative pl-8 pb-8 border-l-2 border-primary/30 last:pb-0">
                    <div className="absolute -left-3 top-0 w-6 h-6 rounded-full bg-primary flex items-center justify-center">
                      <Briefcase className="w-3 h-3 text-primary-foreground" />
                    </div>
                    <p className="text-sm text-muted-foreground mb-2">{exp.period}</p>
                    <h5 className="text-lg font-bold mb-1">
                      {exp.title} - {exp.company}
                    </h5>
                    <p className="text-muted-foreground text-sm leading-relaxed">
                      {exp.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="space-y-8">
            <div className="rounded-2xl overflow-hidden shadow-xl">
              <img
                src={laptopImage}
                alt="Workspace with laptop"
                className="w-full h-auto object-cover"
              />
            </div>

            <div>
              <h4 className="text-2xl font-bold mb-6">Skills</h4>
              <div className="space-y-4">
                {skills.map((skill) => (
                  <div key={skill.name}>
                    <div className="flex justify-between mb-2">
                      <span className="font-semibold">{skill.name}</span>
                      <span className="text-muted-foreground">{skill.percentage}%</span>
                    </div>
                    <div className="h-2 bg-secondary rounded-full overflow-hidden">
                      <div
                        className="h-full bg-primary transition-all duration-1000 ease-out"
                        style={{ width: `${skill.percentage}%` }}
                      ></div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
