import { Card } from "@/components/Card";

export const Project = () => (
  <section id="projects" className="mx-auto max-w-6xl px-6 py-24">
    <h2 className="text-center text-3xl font-extrabold uppercase tracking-tight text-primary md:text-4xl">
      Projetos em destaque
    </h2>
    <p className="mx-auto mt-4 max-w-2xl text-center text-base leading-7 text-muted-foreground md:text-lg">
      Conheça alguns projetos que desenvolvi, incluindo trabalhos pessoais e para clientes, com cada projeto apresentando seu próprio estudo de caso.
    </p>
    <div className="mt-12 flex flex-col gap-6">
      <Card
        img="https://cdn.discordapp.com/attachments/1268012950153728052/1510405512347385878/image.png?ex=6a1cb240&is=6a1b60c0&hm=01225eb02cacb52e8fd2b4aecd51ee816a7619b82ab7ed8de56c2582d72dadb7&"
        title="ApplyHub"
        description="Gerenciador de candidaturas para organizar vagas de emprego, acompanhar status, favoritar oportunidades e visualizar informações de forma simples e prática."
        link="https://apply-hub-psi.vercel.app/"
      />
      <Card
        img="https://cdn.discordapp.com/attachments/1268012950153728052/1510406873352769626/6EDD4ED0-4A21-4DCC-ACBB-88B859AA1D40.png?ex=6a1cb384&is=6a1b6204&hm=db5a7984b9f2b2daeb16a931a5c43247d4d5863fe9f60f69c077fe215d7c1825&"
        title="MoneyTrack"
        description="Sistema de gestão financeira pessoal para controlar receitas, despesas, saldo, categorias e contas em um dashboard claro e útil."
        link="https://money-track-pearl.vercel.app/"
      />
    </div>
  </section>
);
