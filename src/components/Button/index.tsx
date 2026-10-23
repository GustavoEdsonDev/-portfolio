type ButtonProps = {
  text?: string;
};

export const Button = ({ text }: ButtonProps) => (
  <button className="cursor-pointer rounded-lg bg-primary px-5 py-3 text-sm font-bold text-primary-foreground shadow-lg shadow-primary/20 transition hover:-translate-y-0.5 hover:bg-primary/90">
    {text}
  </button>
);
