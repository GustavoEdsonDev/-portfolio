import { useState } from "react";
import { Menu, X } from "lucide-react";

type Props = {
  logo?: string;
};

const navLinks = [
  {
    label: "Início",
    href: "#home",
  },
  {
    label: "Sobre",
    href: "#about",
  },
  {
    label: "Projetos",
    href: "#projects",
  },

];

export const Nav = ({ logo = "Gustavo.dev" }: Props) => {
  const [isOpen, setIsOpen] = useState(false);

  const closeMenu = () => {
    setIsOpen(false);
  };

  return (
    <header className="fixed left-0 top-0 z-50 w-full border-b border-zinc-800 bg-zinc-950/80 backdrop-blur-md">
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <a
          href="#home"
          onClick={closeMenu}
          className="text-xl font-extrabold tracking-tight text-white transition hover:text-red-500"
        >
          {logo}
        </a>

        <ul className="hidden items-center gap-8 text-sm font-semibold uppercase tracking-wider text-zinc-400 md:flex">
          {navLinks.map((link) => (
            <li key={link.href}>
              <a href={link.href} className="transition hover:text-red-500">
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        <a
          href="#footer"
          className="hidden rounded-lg border border-red-500/40 px-4 py-2 text-sm font-semibold text-red-500 transition hover:bg-red-500 hover:text-white md:inline-flex"
        >
          Fale comigo
        </a>

        <button
          type="button"
          onClick={() => setIsOpen(!isOpen)}
          className="inline-flex items-center justify-center rounded-lg border border-zinc-800 p-2 text-zinc-300 transition hover:border-red-500/50 hover:text-red-500 md:hidden"
          aria-label="Abrir menu"
        >
          {isOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </nav>

      {isOpen && (
        <div className="border-t border-zinc-800 bg-zinc-950 px-6 py-5 md:hidden">
          <ul className="flex flex-col gap-4 text-sm font-semibold uppercase tracking-wider text-zinc-400">
            {navLinks.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  onClick={closeMenu}
                  className="block rounded-lg px-3 py-2 transition hover:bg-zinc-900 hover:text-red-500"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>

          <a
            href="#footer"
            onClick={closeMenu}
            className="mt-5 inline-flex w-full items-center justify-center rounded-lg bg-red-600 px-4 py-3 text-sm font-semibold text-white transition hover:bg-red-700"
          >
            Fale comigo
          </a>
        </div>
      )}
    </header>
  );
};