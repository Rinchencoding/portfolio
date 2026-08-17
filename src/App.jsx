import React, { useState } from "react";
import Navbar from "./components/Navbar/Navbar";
import About from "./components/About/About";
import Skills from "./components/Skills/Skills";
import Experience from "./components/Experience/Experience";
import Work from "./components/Work/Work";
import Education from "./components/Education/Education";
import Contact from "./components/Contact/Contact";
import Footer from "./components/Footer/Footer";
import BlurBlob from "./components/BlurBlob";
import ScrollProgressBar from "./components/ScrollProgressBar";
import BackToTop from "./components/BackToTop";
import Certificate from "./components/Certificate/Certificate.jsx";
import Preloader from "./components/Preloader";

const App = () => {
  const [isLoading, setIsLoading] = useState(true);

  return (
    <div className="relative bg-[#050414]">
      <Preloader onFinish={() => setIsLoading(false)} />
      <ScrollProgressBar />
      <BackToTop />

      {/* Deep space mesh gradient */}
      <div className="pointer-events-none fixed inset-0 z-0 bg-[radial-gradient(ellipse_80%_50%_at_15%_0%,rgba(130,69,236,0.18),transparent_60%),radial-gradient(ellipse_70%_50%_at_85%_20%,rgba(53,195,255,0.14),transparent_60%),radial-gradient(ellipse_60%_40%_at_50%_100%,rgba(255,122,217,0.1),transparent_60%)]" />

      {/* Film-grain noise for texture depth */}
      <div
        className="pointer-events-none fixed inset-0 z-0 opacity-[0.05] mix-blend-overlay"
        style={{
          backgroundImage:
            "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='120' height='120'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='2' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E\")",
        }}
      />

      {/* Background Effects */}
      <BlurBlob
        position={{ top: "35%", left: "20%" }}
        size={{ width: "30%", height: "40%" }}
        color="bg-purple-500"
        duration={22}
      />
      <BlurBlob
        position={{ top: "70%", left: "80%" }}
        size={{ width: "24%", height: "32%" }}
        color="bg-[#35c3ff]"
        duration={26}
      />
      <BlurBlob
        position={{ top: "82%", left: "15%" }}
        size={{ width: "22%", height: "28%" }}
        color="bg-[#ff7ad9]"
        duration={19}
      />

      {/* Grid overlay */}
      <div className="absolute inset-0 z-0 bg-[linear-gradient(to_right,#4f4f4f24_1px,transparent_1px),linear-gradient(to_bottom,#4f4f4f24_1px,transparent_1px)] bg-[size:14px_24px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)]"></div>

      {/* Content */}
      <div className="relative pt-20 pb-40"> {/* Added pb-40 to prevent overlap with bottom nav */}
        <Navbar />

        <section id="about" className="scroll-mt-32 min-h-screen">
          <About heroReady={!isLoading} />
        </section>

        <section id="skills" className="scroll-mt-32 min-h-screen">
          <Skills />
        </section>

        <section
          id="certificate"
          className="scroll-mt-32 min-h-screen flex items-center justify-center"
        >
          <Certificate />
        </section>

        <section id="experience" className="scroll-mt-32 min-h-screen">
          <Experience />
        </section>

        <section id="work" className="scroll-mt-32 min-h-screen">
          <Work />
        </section>

        <section id="education" className="scroll-mt-32 min-h-screen">
          <Education />
        </section>

        <section id="contact" className="scroll-mt-32 min-h-screen">
          <Contact />
        </section>

        {/* Extra bottom padding ensures Footer never gets hidden behind bottom nav */}
        <div className="h-5"></div>

        <Footer />
      </div>
    </div>
  );
};

export default App;
