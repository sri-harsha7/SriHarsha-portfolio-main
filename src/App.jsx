import React from "react";
import { BrowserRouter as Router } from "react-router-dom"; // Still using Router for Link potential or Shell context, or we can remove it if NavBar doesn't need it.
import Shell from "./components/layout/Shell";

// Pages
import Home from "./pages/Home";
import About from "./pages/About";
import Skills from "./pages/Skills";
import Projects from "./pages/Projects";
import Education from "./pages/Education";
import ContactMe from "./pages/ContactMe";

const App = () => {
  return (
    <Router>
      <Shell>
        <div className="space-y-24">
          <section id="home">
            <Home />
          </section>

          <section id="about" className="scroll-mt-24">
            <About />
          </section>

          <section id="skills" className="scroll-mt-24">
            <Skills />
          </section>

          <section id="projects" className="scroll-mt-24">
            <Projects />
          </section>

          <section id="education" className="scroll-mt-24">
            <Education />
          </section>

          <section id="contact" className="scroll-mt-24">
            <ContactMe />
          </section>
        </div>
      </Shell>
    </Router>
  );
};

export default App;
