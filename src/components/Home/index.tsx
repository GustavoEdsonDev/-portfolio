import { Button } from "@/components/Button";
import { motion } from "motion/react";

type HomeProps = {
  text?: string;
  name?: string;
};

export const Home = ({
  name = "Gustavo Edson Nunes",
  text = "Desenvolvedor Full-Stack em formação, focado em criar aplicações modernas, responsivas e com boa experiência para o usuário.",
}: HomeProps) => {
  const terminalLines = [
    ["$ whoami", "gustavo-edson"],
    ["$ role", "full-stack developer"],
    ["$ focus", "interfaces + products"],
    ["$ status", "always learning_"],
  ];

  return (
    <section
      id="home"
      className="mx-auto grid min-h-screen max-w-6xl items-center gap-12 px-6 pb-16 pt-28 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16"
    >
      <div className="text-center lg:text-left">
        <span className="inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/5 px-4 py-2 text-xs font-semibold uppercase tracking-[0.25em] text-primary">
          <span className="h-2 w-2 animate-pulse rounded-full bg-primary" />
          Portfólio pessoal
        </span>

        <h1 className="mt-7 max-w-3xl text-5xl font-black leading-[0.98] tracking-tight text-foreground md:text-7xl">
          Olá, eu sou <span className="text-primary">{name}</span>
        </h1>

        <p className="mt-7 max-w-xl text-base leading-8 text-muted-foreground md:text-lg">
          {text}
        </p>

        <div className="mt-9 flex flex-col gap-4 sm:flex-row lg:justify-start">
          <a href="#projects"><Button text="Ver projetos" /></a>
          <a href="#footer" className="inline-flex items-center justify-center rounded-lg border border-border px-5 py-3 text-sm font-semibold text-foreground transition hover:border-primary hover:text-primary">
            Entrar em contato
          </a>
        </div>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 25 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.25, duration: 0.7 }}
        className="relative"
      >
        <div className="absolute -inset-5 rounded-3xl bg-primary/10 blur-3xl" />
        <div className="relative overflow-hidden rounded-2xl border border-border bg-[#08111f]/90 shadow-2xl shadow-black/30">
          <div className="flex items-center gap-2 border-b border-white/10 px-5 py-4">
            <span className="h-3 w-3 rounded-full bg-red-400" />
            <span className="h-3 w-3 rounded-full bg-yellow-400" />
            <span className="h-3 w-3 rounded-full bg-green-400" />
            <span className="ml-2 font-mono text-xs text-slate-500">gustavo@portfolio:~</span>
          </div>
          <div className="space-y-4 p-6 font-mono text-sm leading-6 md:p-8">
            {terminalLines.map(([command, result], index) => (
              <motion.div
                key={command}
                initial={{ opacity: 0, x: -12 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.65 + index * 0.3, duration: 0.4 }}
              >
                <p className="text-primary">{command}</p>
                <p className="pl-4 text-slate-300"><span className="mr-2 text-blue-400">→</span>{result}</p>
              </motion.div>
            ))}
            <motion.span
              animate={{ opacity: [1, 0, 1] }}
              transition={{ repeat: Infinity, duration: 1 }}
              className="inline-block h-5 w-2 bg-primary align-middle"
            />
          </div>
        </div>
      </motion.div>
    </section>
  );
};
