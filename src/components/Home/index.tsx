import { Button } from "@/components/Button";

type HomeProps = {
  text?: string;
  name?: string;
};

export const Home = ({
  name = "Gustavo Edson Nunes",
  text = "Desenvolvedor Full-Stack em formação, focado em criar aplicações modernas, responsivas e com boa experiência para o usuário.",
}: HomeProps) => {
  return (
    <section
      id="home"
      className="mx-auto flex min-h-screen max-w-5xl flex-col items-center justify-center gap-8 px-6 text-center"
    >
      <span className="rounded-full border border-red-500/30 px-4 py-2 text-sm font-medium uppercase tracking-widest text-red-500">
        Portfólio pessoal
      </span>

      <h1 className="max-w-4xl text-4xl font-extrabold uppercase leading-tight tracking-tight text-foreground md:text-6xl">
        Olá, eu sou{" "}
        <span className="text-red-600">
          {name}
        </span>
      </h1>

      <p className="max-w-2xl text-base leading-7 text-muted-foreground md:text-xl">
        {text}
      </p>

      <div className="flex flex-col gap-4 sm:flex-row">
        <a href="#projects">
          <Button text="Ver projetos" />
        </a>

        <a
          href="#footer"
          className="inline-flex items-center justify-center rounded-lg border border-white/10 px-5 py-2.5 text-sm font-medium text-foreground transition hover:border-red-500/50 hover:text-red-500"
        >
          Entrar em contato
        </a>
      </div>
    </section>
  );
};