type ButtonProps = {
  text?: string;
};

export const Button = ({ text }: ButtonProps) => (
  <button className="bg-red-500 uppercase rounded-md p-2 cursor-pointer font-bold">
    {text}
  </button>
);
