import { Home, User, Briefcase, FolderOpen, Phone } from "lucide-react";
import { useState, useEffect } from "react";

const Navigation = () => {
  const [activeSection, setActiveSection] = useState("home");

  useEffect(() => {
    const handleScroll = () => {
      const sections = ["home", "about", "services", "portfolio", "contact"];
      const scrollPosition = window.scrollY + 100;

      for (const section of sections) {
        const element = document.getElementById(section);
        if (element) {
          const offsetTop = element.offsetTop;
          const offsetHeight = element.offsetHeight;
          
          if (scrollPosition >= offsetTop && scrollPosition < offsetTop + offsetHeight) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navItems = [
    { id: "home", icon: Home, label: "Home" },
    { id: "about", icon: User, label: "About" },
    { id: "services", icon: Briefcase, label: "Services" },
    { id: "portfolio", icon: FolderOpen, label: "Portfolio" },
    { id: "contact", icon: Phone, label: "Contact" },
  ];

  return (
    <nav className="fixed left-0 top-0 h-screen w-20 bg-nav-background border-r border-border z-50 flex flex-col items-center py-8">
      <div className="mb-12">
        <h2 className="text-xl font-bold text-foreground writing-mode-vertical rotate-180">
          ASHTECH
        </h2>
      </div>

      <div className="flex-1 flex flex-col justify-center gap-6">
        {navItems.map((item) => (
          <a
            key={item.id}
            href={`#${item.id}`}
            className={`group flex flex-col items-center gap-2 p-3 rounded-lg transition-all duration-300 relative ${
              activeSection === item.id
                ? "bg-primary text-primary-foreground"
                : "text-muted-foreground hover:bg-nav-hover hover:text-foreground"
            }`}
            title={item.label}
          >
            <item.icon className="w-5 h-5" />
            <span className="text-xs font-medium">{item.label}</span>
          </a>
        ))}
      </div>
    </nav>
  );
};

export default Navigation;
