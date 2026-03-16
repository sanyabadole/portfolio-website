import { ScrollProgress } from "@/components/ui/ScrollProgress";
import { Navbar } from "@/components/ui/Navbar";
import { Hero } from "@/components/sections/Hero";
import { About } from "@/components/sections/About";
import { Projects } from "@/components/sections/Projects";
import { Timeline } from "@/components/sections/Timeline";
import { SkillsSlides } from "@/components/sections/SkillsSlides";
import { Publications } from "@/components/sections/Publications";
import { Contact } from "@/components/sections/Contact";
import { Footer } from "@/components/sections/Footer";
import { BackToTop } from "@/components/ui/BackToTop";
import { fetchGitHubRepos } from "@/lib/github";
import { SITE } from "@/lib/constants";

export default async function Home() {
  const repos = await fetchGitHubRepos(SITE.githubUsername);

  return (
    <>
      <ScrollProgress />
      <Navbar />
      <main>
        <Hero />
        <About />
        <Projects repos={repos} error={false} />
        <Timeline />
        <SkillsSlides />
        <Publications />
        <Contact />
        <Footer />
      </main>
      <BackToTop />
    </>
  );
}
