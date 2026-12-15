import { Hero } from "./app/components/Hero";
import { Navigation } from "./app/components/Navigation";
import { Projects } from "./app/components/Projects";
import { About } from "./app/components/About";
import { Contact } from "./app/components/Contact";
import { PixelSkyScene } from "./app/components/PixelSkyScene";
import { PowerUps } from "./app/components/PowerUps";

export default function App() {
  return (
    <div className="min-h-screen w-full relative overflow-x-hidden">
      <PixelSkyScene />
      <PowerUps />
      <Navigation />
      <main className="relative z-10">
        <Hero />
        <Projects />
        <About />
        <Contact />
      </main>
    </div>
  );
}
