import { Mail, Code, ArrowUp, Phone } from "lucide-react";

interface FooterProps {
  title?: string;
  github?: string;
  rights?: string;
  email?: string;
  phoneNumber?: string;
}

export const Footer = ({
  title = "Gustavo Edson Nunes",
  github = "https://github.com/GustavoEdsonDev",
  email = "gustavoedsonnunes@gmail.com",
  rights = "Todos os direitos reservados.",
  phoneNumber = "(31) 99916-7140"
}: FooterProps) => {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-white/10 bg-background px-6 py-10 text-foreground bg-red-500" id="footer">
      <div className="mx-auto flex max-w-6xl flex-col gap-8 md:flex-row md:items-center md:justify-between">
        <div>
          <h2 className="text-xl font-semibold">{title}</h2>

          <p className="mt-2 max-w-md text-sm text-muted-foreground">
            Desenvolvedor Full-Stack em formação, criando aplicações modernas,
            responsivas e focadas em experiência do usuário.
          </p>
        </div>

        <div className="flex flex-col gap-3 text-sm text-muted-foreground">
          <a
            href={`mailto:${email}`}
            className="flex items-center gap-2 transition hover:text-foreground"
          >
            <Mail size={18} />
            <span>{email}</span>
          </a>

          <a
            href={github}
            target="_blank"
            rel="noreferrer"
            className="flex items-center gap-2 transition hover:text-foreground"
          >
            <Code size={18} />
            <span>GitHub: GustavoEdsonDev</span>
          </a>
           <a
            href={phoneNumber}
            target="_blank"
            rel="noreferrer"
            className="flex items-center gap-2 transition hover:text-foreground"
          >
            <Phone size={18} />
            <span>{phoneNumber}</span>
          </a>
        </div>

        <a
          href="#home"
          aria-label="Voltar ao topo"
          className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 text-muted-foreground transition hover:border-primary hover:text-primary"
        >
          <ArrowUp size={18} />
        </a>
      </div>

      <div className="mx-auto mt-8 max-w-6xl border-t border-white/10 pt-5">
        <p className="text-center text-xs text-muted-foreground">
          © {year} {title}. {rights}
        </p>
      </div>
    </footer>
  );
};