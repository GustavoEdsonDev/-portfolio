import { Card } from "@/components/Card";

export const Project = () => {
  return (
    <section className="flex justify-center flex-col gap-5 flex-wrap about">
      <h2 className="text-center text-3xl uppercase underline p-4 lin text-red-600 font-extrabold">
        projetos
      </h2>
      <p className="text-center text-2xl">
        Conheça alguns projetos que desenvolvi, incluindo trabalhos pessoais e
        para clientes, com cada projeto apresentando seu próprio estudo de caso.
      </p>
      <div className="flex flex-col m-[50px] gap-4 flex-wrap">
        <Card
          img="https://cdn.discordapp.com/attachments/1268012950153728052/1510405512347385878/image.png?ex=6a1cb240&is=6a1b60c0&hm=01225eb02cacb52e8fd2b4aecd51ee816a7619b82ab7ed8de56c2582d72dadb7&"
          title="ApplyHub"
          description="Gerenciador de candidaturas desenvolvido para ajudar usuários a organizarem suas vagas de emprego em um só lugar. A aplicação permite cadastrar oportunidades, acompanhar o status de cada candidatura, favoritar vagas importantes e visualizar informações de forma simples e prática.?"
        link="https://apply-hub-psi.vercel.app/"
        />
        <Card
          img="https://cdn.discordapp.com/attachments/1268012950153728052/1510406873352769626/6EDD4ED0-4A21-4DCC-ACBB-88B859AA1D40.png?ex=6a1cb384&is=6a1b6204&hm=db5a7984b9f2b2daeb16a931a5c43247d4d5863fe9f60f69c077fe215d7c1825&"
          title="MoneyTrack"
          description="
     Sistema de gestão financeira pessoal criado para facilitar o controle de receitas, despesas e saldo. O projeto conta com cadastro de transações, categorias, contas e dashboard com resumo financeiro, ajudando o usuário a acompanhar melhor sua vida financeira."
        link="https://money-track-pearl.vercel.app/ "
        />
      </div>
    </section>
  );
};