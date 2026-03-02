import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Projects from "./components/Projects";
import Contact from "./components/Contact";
import About from "./components/About";
import Skills from "./components/Skills";
import Footer from "./components/Footer";
import Education from "./components/Education";


function App() {
  return (
    <>
      <Navbar />
      <Hero />
      <About/>
      <Education/>
      <Skills/>
      <Projects />
      <Contact />
      <Footer/>
    </>
    
  );
}

    
export default App;