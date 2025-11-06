import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const Portfolio = () => {
  const projects = [
    { name: "Kashkan Restaurants", category: "Website Design & Development" },
    { name: "Eterne Clinic", category: "Website Design & Development" },
    { name: "Miyuki World", category: "Website Design & Development" },
    { name: "Aurul", category: "Website Design & Development" },
    { name: "Shreya Life Sciences", category: "Website Design & Development" },
    { name: "MediHSE", category: "Website Designing" },
    { name: "Xceed Group", category: "Website Designing" },
    { name: "R5 Design Hub", category: "Website Designing" },
    { name: "India Art Festival", category: "Website Designing" },
    { name: "CMWPL", category: "Website Designing" },
    { name: "Mhapartners", category: "Website Designing" },
    { name: "Dr.Deepak Ugra", category: "Website Designing" },
    { name: "Suhel Rais Khan", category: "Website Designing" },
    { name: "Film Bazaar India", category: "Website Designing" },
    { name: "Pinnaclebizindia", category: "Website Designing" },
  ];

  return (
    <section id="portfolio" className="min-h-screen py-20 ml-20 bg-background">
      <div className="container mx-auto px-8">
        <div className="text-center mb-16">
          <h2 className="text-5xl font-bold mb-4">My Portfolio</h2>
          <p className="text-muted-foreground text-lg">Website Designing</p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <Card
              key={index}
              className="bg-card border-border hover:border-primary/50 transition-all duration-300 hover:shadow-lg hover:shadow-primary/10 overflow-hidden group cursor-pointer"
            >
              <div className="aspect-video bg-gradient-to-br from-primary/20 to-primary/5 flex items-center justify-center relative overflow-hidden">
                <div className="absolute inset-0 bg-primary/10 group-hover:bg-primary/20 transition-all duration-300"></div>
                <div className="text-6xl font-bold text-primary/20 group-hover:text-primary/30 transition-all duration-300">
                  {project.name.charAt(0)}
                </div>
              </div>
              <CardHeader>
                <CardTitle className="text-xl">{project.name}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">{project.category}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Portfolio;
