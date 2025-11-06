import NewNavigation from "@/components/NewNavigation";
import NewHero from "@/components/NewHero";
import NewAbout from "@/components/NewAbout";
import NewSkills from "@/components/NewSkills";
import NewProjects from "@/components/NewProjects";
import NewAchievements from "@/components/NewAchievements";
import NewContact from "@/components/NewContact";
import ResumeSection from "@/components/ResumeSection";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <NewNavigation />
      <NewHero />
      <NewAbout />
      <NewSkills />
      <NewProjects />
      <NewAchievements />
      <ResumeSection />
      <NewContact />
    </div>
  );
};

export default Index;
