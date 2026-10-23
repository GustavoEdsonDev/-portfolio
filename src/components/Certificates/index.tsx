import { ExternalLink, Award } from "lucide-react";

type Certificate = {
  title: string;
  description: string;
  image: string;
  link: string;
};

const certificates: Certificate[] = [
  {
    title: "Desenvolvimento Web",
    description:
      "Certificação em fundamentos do desenvolvimento web, com foco em interfaces responsivas e boas práticas.",
    image:
      "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=900&q=80",
    link: "#",
  },
  {
    title: "JavaScript e TypeScript",
    description:
      "Formação voltada para a criação de aplicações modernas utilizando JavaScript, TypeScript e seus principais recursos.",
    image:
      "https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=900&q=80",
    link: "#",
  },
];

export const Certificates = () => (
  <section id="certificates" className="mx-auto max-w-6xl px-6 py-24">
    <div className="mx-auto max-w-2xl text-center">
      <span className="inline-flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.3em] text-primary">
        <Award size={18} />
        Conquistas
      </span>
      <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-foreground md:text-4xl">
        Certificados
      </h2>
      <p className="mt-4 text-base leading-7 text-muted-foreground md:text-lg">
        Cursos e certificações que representam minha evolução constante na área
        de tecnologia.
      </p>
    </div>

    <div className="mt-12 grid gap-6 md:grid-cols-2">
      {certificates.map((certificate) => (
        <article
          key={certificate.title}
          className="group overflow-hidden rounded-2xl border border-border bg-card shadow-xl shadow-black/10 transition hover:-translate-y-1 hover:border-primary/40"
        >
          <div className="h-52 overflow-hidden bg-slate-900">
            <img
              src={certificate.image}
              alt={`Imagem do certificado ${certificate.title}`}
              className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
            />
          </div>

          <div className="p-6">
            <h3 className="text-xl font-bold text-foreground">
              {certificate.title}
            </h3>
            <p className="mt-3 text-sm leading-6 text-muted-foreground">
              {certificate.description}
            </p>
            <a
              href={certificate.link}
              target="_blank"
              rel="noreferrer"
              className="mt-5 inline-flex items-center gap-2 rounded-lg border border-primary/30 px-4 py-2.5 text-sm font-semibold text-primary transition hover:bg-primary hover:text-primary-foreground"
            >
              Ver certificado
              <ExternalLink size={16} />
            </a>
          </div>
        </article>
      ))}
    </div>
  </section>
);
