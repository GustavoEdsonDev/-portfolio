import { motion } from "motion/react";
import { About } from "@/components/About";
import { Certificates } from "@/components/Certificates";
import { Footer } from "@/components/Footer";
import { Home } from "@/components/Home";
import { Nav } from "@/components/Nav";
import { Project } from "@/components/Project";

function App() {
  return (
    <>
      <Nav logo="gustavo.dev" />
      <motion.div
        initial={{ opacity: 0, y: -30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <Home
          name="Gustavo Edson Nunes"
          text="Desenvolvedor web apaixonado por criar e gerenciar sites e aplicações que unem qualidade, precisão e uma ótima experiência para cada pessoa."
        />
      </motion.div>
      <About />
      <Project />
      <Certificates />
      <Footer />
    </>
  );
}

export default App;
