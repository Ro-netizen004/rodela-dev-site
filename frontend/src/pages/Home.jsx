import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import Projects from "./Projects";
import Contact from "./Contact";
import Footer from "./Footer";
import TechStack from "../components/TechStack";
import About from "./About";
import Education from "./Education";

const Home = () => {
  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    if (element) element.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div>
      <Navbar />

      {/* Hero Section */}
      <Hero scrollToSection={scrollToSection} />

      {/* About Section */}
      <section
        id="about"
        className="text-gray-800 font-sans scroll-mt-24"
      >
        <div className="max-w-6xl mx-auto px-8 md:px-20">
          <About />
        </div>
      </section>
      
      <section
        id="education"
        className="text-gray-800 font-sans scroll-mt-24"
      >
        <div className="max-w-6xl mx-auto px-8 md:px-20">
          <Education />
        </div>
      </section>

      {/* Projects Section */}
      <section
        id="projects"
        className="scroll-mt-24 bg-white text-gray-800 font-sans py-0"
      >
        <div className="max-w-6xl mx-auto px-8 md:px-20">
          <Projects />
        </div>
        <TechStack />
      </section>

      {/* Contact Section */}
      <section
        id="contact"
        className="min-h-screen bg-white text-gray-800 font-sans py-24"
      >
        <div className="max-w-6xl mx-auto px-8 md:px-20">
          <Contact />
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Home;

