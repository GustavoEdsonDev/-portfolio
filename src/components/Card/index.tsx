import { Button } from "@/components/Button";

type PropsCard = {
  img?: string;
  title: string;
  description: string;
  link?: string;
};

export const Card = ({ img, title, description, link }: PropsCard) => {
  return (
    <article className="mx-auto grid w-full max-w-5xl overflow-hidden rounded-2xl border border-border bg-card shadow-xl shadow-black/10 transition hover:-translate-y-1 hover:border-primary/30 md:grid-cols-[380px_1fr]">
      {img && (
        <div className="h-[220px] overflow-hidden bg-slate-900 md:h-[240px]">
          <img
            src={img}
            alt={`Imagem do projeto ${title}`}
            className="h-full w-full object-cover object-top"
          />
        </div>
      )}

      <div className="flex flex-col justify-center gap-3 p-5">
        <h3 className="text-xl font-bold text-foreground md:text-2xl">
          {title}
        </h3>

        <p className="max-w-xl text-sm leading-6 text-muted-foreground">
          {description}
        </p>

        {link && (
          <a href={link} target="_blank" rel="noreferrer" className="w-fit">
            <Button text="Visitar projeto" />
          </a>
        )}
      </div>
    </article>
  );
};