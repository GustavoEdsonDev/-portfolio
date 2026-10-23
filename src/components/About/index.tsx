import { Button } from "@/components/Button";
import { Skills } from "@/components/Skills";

export const About = () => {
  const skills = [
    "JavaScript",
    "TypeScript",
    "React.js",
    "Next.js",
    "Node.js",
    "Express",
    "Supabase",
    "MySQL",
    "MongoDB",
    "Python",
    "C#",
    "HTML",
    "CSS",
    "Tailwind CSS",
    "Styled-Components",
    "IA aplicada ao desenvolvimento",
  ];

  return (
    <section id="about" className="mx-auto max-w-6xl px-6 py-24">
      <div className="mx-auto max-w-3xl text-center">
        <span className="text-sm font-semibold uppercase tracking-[0.3em] text-primary">
          Sobre mim
        </span>

        <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-foreground md:text-4xl">
          Conheça um pouco mais sobre mim
        </h2>

        <p className="mt-5 text-base leading-7 text-muted-foreground md:text-lg">
          Aqui você encontrará mais informações sobre quem eu sou, o que faço e
          minhas habilidades atuais nas áreas de programação e tecnologia.
        </p>
      </div>

      <div className="mt-16 grid gap-12 md:grid-cols-2 md:items-start">
        <div className="rounded-2xl border border-border bg-card/70 p-6 shadow-xl shadow-black/10">
          <h3 className="text-2xl font-bold text-foreground">
            Desenvolvedor Full-Stack em formação
          </h3>

          <div className="mt-5 space-y-4 text-sm leading-7 text-muted-foreground md:text-base">
            <p>
              Olá! Eu sou Gustavo Edson Nunes, brasileiro e estudante de
              Análise e Desenvolvimento de Sistemas, apaixonado por tecnologia,
              desenvolvimento web e criação de interfaces modernas.
            </p>

            <p>
              Tenho experiência com TypeScript, JavaScript, React.js, Next.js,
              Node.js e Supabase, atuando tanto no desenvolvimento frontend
              quanto backend.
            </p>

            <p>
              Ao longo da minha trajetória, venho desenvolvendo projetos
              práticos com autenticação, dashboards, CRUDs, banco de dados,
              responsividade e foco em experiência do usuário.
            </p>

            <p>
              Gosto de aprender continuamente, resolver problemas e transformar
              ideias em aplicações reais, úteis e bem estruturadas.
            </p>
          </div>

          <div className="mt-6">
            <a href="#footer">
              <Button text="Entrar em contato" />
            </a>
          </div>
        </div>

        <div className="rounded-2xl border border-border bg-card/70 p-6 shadow-xl shadow-black/10">
          <h3 className="text-2xl font-bold text-foreground">
            Minhas habilidades
          </h3>

          <p className="mt-3 text-sm leading-6 text-muted-foreground">
            Tecnologias e ferramentas que utilizo para criar aplicações
            modernas, responsivas e escaláveis.
          </p>

          <div className="mt-6">
            <Skills skills={skills} />
          </div>
        </div>
      </div>
    </section>
  );
};