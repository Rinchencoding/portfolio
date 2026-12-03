import { lazy, Suspense } from "react";
import Nav from "./components/Story/Nav";
import Loader from "./components/Story/Loader";
import {
  About,
  Building,
  Craft,
  Milestones,
  Prologue,
  Roots,
  SelectedWork,
  Sunrise,
} from "./components/Story/Chapters";

const JourneyCanvas = lazy(() => import("./components/Journey/JourneyCanvas"));

// The portfolio is one walk through a valley at night: each chapter is a
// camera stop in the 3D scene behind the page, ending at sunrise.
const App = () => (
  <div className="relative bg-[#06080d] text-[#ece6da] antialiased">
    <Loader />
    <Suspense fallback={null}>
      <JourneyCanvas />
    </Suspense>
    <Nav />

    <main className="relative z-10">
      <Prologue />
      <About />
      <Roots />
      <Craft />
      <Milestones />
      <Building />
      <SelectedWork />
      <Sunrise />
    </main>
  </div>
);

export default App;
