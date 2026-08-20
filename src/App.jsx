import { useEffect, useState } from "react";
import "./App.css";

import Navbar from "./component/Navbar.jsx";
import Hero from "./component/Hero.jsx";
import About from "./component/About.jsx";
import Skills from "./component/Skills.jsx";
import Project from "./component/Project.jsx";
import Contact from "./component/Contact.jsx";
import Footer from "./component/Footer.jsx";

function App() {
  const [lightTheme, setLightTheme] = useState(() => {
    return localStorage.getItem("theme") === "light";
  });

  useEffect(() => {
    localStorage.setItem("theme", lightTheme ? "light" : "dark");
  }, [lightTheme]);

  return (
    <div className={lightTheme ? "app light-theme" : "app"}>

      <Navbar
        lightTheme={lightTheme}
        onToggleTheme={() => setLightTheme((value) => !value)}
      />

      <main>
        <Hero />
        <About />
        <Skills />
        <Project />
        <Contact />
      </main>

      <Footer />

    </div>
  );
}

export default App;
