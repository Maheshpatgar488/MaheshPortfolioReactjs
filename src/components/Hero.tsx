import { Button } from "@/components/ui/button";
import { Download } from "lucide-react";
import heroImage from "@/assets/hero-image.jpg";

const Hero = () => {
  return (
    <section id="home" className="min-h-screen flex items-center bg-hero-gradient ml-20">
      <div className="container mx-auto px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <div className="space-y-2">
              {/* <p className="text-muted-foreground text-lg">👋 Hi, I'm</p> */}
              <h1 className="text-6xl lg:text-7xl font-bold text-foreground">
                Mahesh Patgar
              </h1>
              <h2 className="text-2xl lg:text-3xl text-primary font-semibold">
                I'm a ReactJs Website Developer
              </h2>
            </div>

            <p className="text-muted-foreground text-lg leading-relaxed max-w-2xl">
              Web presence has become a necessity for your business to remain active in modern times. 
              The website is your business' true reflection that does not just provide your company's 
              information but enables users to connect your business type. Thus a website should be 
              built with full commitment and passion, utilizing the most advanced web development techniques.
            </p>

            <Button className="bg-primary text-primary-foreground hover:bg-primary/90 gap-2 text-lg px-8 py-6">
              <Download className="w-5 h-5" />
              Download CV
            </Button>
          </div>

          <div className="relative">
            <div className="relative rounded-2xl overflow-hidden shadow-2xl">
              <img
                src={heroImage}
                alt="Ashish Tarale - Senior Website Developer"
                className="w-full h-auto object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background/80 to-transparent"></div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
