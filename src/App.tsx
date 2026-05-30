import { Nav } from "@/components/Nav";
import { Home } from "@/components/Home";
import { About } from "@/components/About";
import { Project } from "@/components/Project";
import { motion } from "motion/react";
import { Footer } from "@/components/Footer";

function App() {
  return (
    <>
      <Nav logo="gustavo edson" />
      <motion.div
        id="home"
        className="#name"
        initial={{ opacity: 0, y: -50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <Home
          name="Gustavo Edson Nunes"
          text="Um desenvolvedor web habilidoso, criando e gerenciando sites e aplicações web para garantir o sucesso de todo o produto com qualidade e precisão."
        />
      </motion.div>
      <div id="about">
        <About />
      </div>
      <div id="projects">
        <Project />
      </div>
      <Footer />
    </>
  );
}

export default App;
