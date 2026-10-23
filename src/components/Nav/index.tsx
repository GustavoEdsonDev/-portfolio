import { useState } from "react";
import { Menu, X } from "lucide-react";

type Props = { logo?: string };

const navLinks = [
  { label: "Início", href: "#home" },
  { label: "Sobre", href: "#about" },
  { label: "Projetos", href: "#projects" },
  { label: "Certificados", href: "#certificates" },
];

export const Nav = ({ logo = "Gustavo.dev" }: Props) => {
  const [isOpen, setIsOpen] = useState(false);
  const closeMenu = () => setIsOpen(false);

  return (
    <header className="fixed left-0 top-0 z-50 w-full border-b border-white/5 bg-[#060b14]/75 backdrop-blur-xl">
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <a href="#home" onClick={closeMenu} className="text-xl font-extrabold tracking-tight text-white transition hover:text-primary">
          {logo}
        </a>
        <ul className="hidden items-center gap-8 text-sm font-semibold uppercase tracking-wider text-slate-400 md:flex">
          {navLinks.map((link) => (
            <li key={link.href}><a href={link.href} className="transition hover:text-primary">{link.label}</a></li>
          ))}
        </ul>
        <a href="#footer" className="hidden rounded-lg border border-primary/40 px-4 py-2 text-sm font-semibold text-primary transition hover:bg-primary hover:text-primary-foreground md:inline-flex">
          Fale comigo
        </a>
        <button type="button" onClick={() => setIsOpen(!isOpen)} className="inline-flex items-center justify-center rounded-lg border border-border p-2 text-slate-300 transition hover:border-primary/50 hover:text-primary md:hidden" aria-label={isOpen ? "Fechar menu" : "Abrir menu"}>
          {isOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </nav>
      {isOpen && (
        <div className="border-t border-border bg-[#060b14] px-6 py-5 md:hidden">
          <ul className="flex flex-col gap-2 text-sm font-semibold uppercase tracking-wider text-slate-400">
            {navLinks.map((link) => <li key={link.href}><a href={link.href} onClick={closeMenu} className="block rounded-lg px-3 py-2 transition hover:bg-secondary hover:text-primary">{link.label}</a></li>)}
          </ul>
          <a href="#footer" onClick={closeMenu} className="mt-5 inline-flex w-full items-center justify-center rounded-lg bg-primary px-4 py-3 text-sm font-semibold text-primary-foreground">Fale comigo</a>
        </div>
      )}
    </header>
  );
};
