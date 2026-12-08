import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Skill from "./components/Skill";
import Services from "./components/Services";
import MyWork from "./components/MyWork";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

function App() {
  return (
    <div className="min-h-screen bg-brand-deep text-slate-100">
      <Navbar />
      <main>
        <Hero id="inicio" />
        <About id="about" />
        <Skill id="skill" />
        <Services id="services" />
        <MyWork id="work" />
        <Contact id="contact" />
      </main>
      <Footer />
    </div>
  );
}

export default App;