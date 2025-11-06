import { Code, Palette, Camera } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

const Services = () => {
  const services = [
    {
      icon: Code,
      title: "Web Development & Designing",
      description:
        "Web Development & Designing is the initial phase of building a website from scratch. For a website to be responsive, engaging, and easy to navigate, strategic designing has to be implemented in this early stage. Proficient web designers do the primary task of transforming a concept into a visually appealing layout. This design or layout governs how the website will look or feel to users. In this designing process, expert web designers intricate the best possible user experience.",
    },
    {
      icon: Palette,
      title: "Graphic Designing",
      description:
        "In this era of cutthroat competition, a brand needs smart and creative audio-visual representations to make an impression on the audience's mind. If your brand does not have an interesting visual identity, chances are that it will be lost in the competition. With so many rival companies vying for business, you need to have appealing and engrossing designs that will grab the attention of your targeted customer base and make them remember your business the next time they are shopping for similar products or services.",
    },
    {
      icon: Camera,
      title: "Photography",
      description:
        "Photography is another skill that most consider automatic when they're given any decent camera. When looking over photos taken by a professional versus someone who takes pictures because they can, there is a distinct difference. Your customers can see it too. Being a multimedia production agency we only produce content of the highest quality. All of the content that you put out there should be impeccable in order to keep up the quality of your brand. No, not every social media post needs to be professional quality, but advertisements and pretty much everything else need to be of the elevated quality that your customers have learned to expect from your brand.",
    },
  ];

  return (
    <section id="services" className="min-h-screen py-20 ml-20 bg-secondary/30">
      <div className="container mx-auto px-8">
        <div className="text-center mb-16">
          <h2 className="text-5xl font-bold mb-4">MY SERVICES</h2>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <Card
              key={index}
              className="bg-card border-border hover:border-primary/50 transition-all duration-300 hover:shadow-lg hover:shadow-primary/10"
            >
              <CardHeader>
                <div className="w-16 h-16 rounded-xl bg-primary/10 flex items-center justify-center mb-4">
                  <service.icon className="w-8 h-8 text-primary" />
                </div>
                <CardTitle className="text-2xl">{service.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-muted-foreground leading-relaxed">
                  {service.description}
                </CardDescription>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
