import Landing from "@/components/Landing/Landing";
import About from "@/components/about/About";
import WhatWEDo from "@/components/activities/WhatWeDo";
import Events from "@/components/activities/Events";
import Community from "@/components/community/Community";
import JoinAgentblazer from "@/components/join/JoinAgentBlazer";
import Footer from "@/components/footer/Footer";
import ParallaxDriver from "@/components/parallax/ParallaxDriver";
import RevealDriver from "@/components/parallax/RevealDriver";

export default function Home() {
  return(
    <main>
      <ParallaxDriver />
      <RevealDriver />
      <Landing />
      <About />
      <WhatWEDo />
      <Community />
      <Events />
      <JoinAgentblazer />
      <Footer />
    </main>
  );
}
