import { BrowserRouter } from "react-router-dom";

import {
  About,
  Contact,
  Experience,
  Feedbacks,
  Hero,
  Navbar,
  Tech,
  Works,
  StarsCanvas,
} from "./components";
import "/node_modules/flag-icons/css/flag-icons.min.css";
import { PropagateLoader } from "react-spinners";
import { Suspense } from "react";
import { Toaster } from "react-hot-toast";

const App = () => {
  return (
    <Suspense fallback={<PropagateLoader />}>
      <Toaster />
      <BrowserRouter>
        <div className="relative z-0 bg-primary">
          <div className="bg-hero-pattern bg-cover bg-no-repeat bg-center">
            <Navbar />
            <Hero />
          </div>
          <About />
          <Experience />
          <Tech />
          <Works />
          {/* <Feedbacks /> */}
          <div className="relative z-0">
            <Contact />
            <StarsCanvas />
          </div>
        </div>
      </BrowserRouter>
    </Suspense>
  );
};

export default App;
