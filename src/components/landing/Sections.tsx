import { useEffect, useState } from "react";
import { Play, X, Check, Plus, Minus, Wallet, ShoppingCart, TrendingUp, Settings } from "lucide-react";
import logo from "@/assets/logo-fundo-escuro.svg";
import retrato from "@/assets/fagner-retrato.jpg.asset.json";
import escritorio from "@/assets/fagner-escritorio.jpg.asset.json";
import terno from "@/assets/fagner-terno-cinza.jpg.asset.json";
import { Reveal, Cta } from "./ui";
import azul from "@/assets/fagner-terno-azul-escritorio.jpg.asset.json";
import bege from "@/assets/fagner-blazer-bege.jpg.asset.json";
import { LeadForm } from "./LeadForm";

const photo = { filter: "contrast(1.05) saturate(.92)" } as const;

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [progress, setProgress] = useState(0);
  useEffect(() => {
    const on = () => {
      setScrolled(window.scrollY > 40);
      const h = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(h > 0 ? window.scrollY / h : 0);
    };
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);
  return (
    <header className={`fixed inset-x-0 top-0 z-40 transition-colors duration-300 ${scrolled ? "border-b border-white/10 bg-ink/85 backdrop-blur-md" : ""}`}>
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-5 py-4 md:px-8">
        <img src={logo} alt="Fagner Venttura — Gestão de supermercados & farmácias" className="h-8 w-auto md:h-10" />
        <a href="#cadastro" className="btn-gold hidden !px-5 !py-3 !text-[12px] sm:inline-flex">Quero minha análise</a>
      </div>
      <div className="h-[2px] origin-left bg-gold" style={{ transform: `scaleX(${progress})` }} />
    </header>
  );
}

/* BLOCO 1 */
export function Hero() {
  return (
    <section className="grain relative overflow-hidden bg-ink pt-28 pb-20 md:pt-36 md:pb-28">
      <div aria-hidden className="pointer-events-none absolute -top-40 right-0 size-[700px] rounded-full bg-gold/10 blur-[140px]" />
      <div aria-hidden className="hero-fx pointer-events-none absolute inset-0 overflow-hidden">
        <div className="grid-lines" />
        <div className="orb -left-20 top-40 size-72 bg-gold/20" />
        <div className="orb right-[-60px] top-[55%] size-64 bg-gold/15" style={{ animationDelay: "-7s" }} />
      </div>
      <div className="relative mx-auto grid max-w-7xl gap-14 px-5 md:px-8 lg:grid-cols-[1.25fr_1fr] lg:items-center lg:gap-16">
        <div>
          <div>
            <h1 className="headline text-[clamp(2rem,4.6vw,4rem)] uppercase">
              Como transformar a gestão do seu supermercado em até 90 dias e{" "}
              <span className="serif-gold normal-case">descobrir oportunidades para aumentar sua lucratividade!</span>
            </h1>
          </div>
          <div>
            <p className="mt-7 max-w-2xl text-lg leading-relaxed text-off-white/90">
              Por meio de inteligência financeira, redução de desperdícios, compras estratégicas e novas oportunidades de expansão, incluindo farmácias dentro de supermercados.
            </p>
            <p className="mt-4 max-w-2xl text-[17px] leading-relaxed text-muted-ink">
              Entre para o VentturãFarm360 e descubra como melhorar a gestão financeira, controlar margens e planejar o crescimento do seu supermercado com 6 meses de acompanhamento, 24 encontros ao vivo e orientação direta de Fagner Venttura, contador com mais de 20 anos de experiência.
            </p>
          </div>
        </div>
        <div>
          <div id="cadastro" className="scroll-mt-28 rounded-2xl border border-white/10 bg-ink-3 p-6 md:p-8 lg:sticky lg:top-28">
            <h2 className="headline text-2xl uppercase md:text-[1.7rem]">
              Descubra o potencial de <span className="serif-gold normal-case">lucratividade do seu supermercado!</span>
            </h2>
            <p className="mt-3 mb-6 text-sm leading-relaxed text-muted-ink">
              Preencha seus dados para solicitar uma análise estratégica inicial e conhecer as condições de participação no VentturãFarm360.
            </p>
            <LeadForm />
          </div>
        </div>
      </div>
    </section>
  );
}

/* VÍDEO */
export function Video() {
  return (
    <section className="bg-ink-2 py-20 md:py-28">
      <div className="mx-auto flex max-w-7xl flex-col items-center px-5 text-center md:px-8">
        <Reveal className="w-full">
          <div className="relative mx-auto aspect-[9/16] w-full max-w-[380px] overflow-hidden rounded-2xl border border-white/10 bg-ink-3">
            <img src={azul.url} alt="Fagner Venttura" loading="lazy" className="size-full object-cover object-top" style={photo} />
            <div className="absolute inset-0 bg-linear-to-t from-ink via-ink/30 to-transparent" />
            <div className="absolute inset-0 grid place-items-center">
              <span className="relative grid size-20 place-items-center rounded-full bg-gold text-ink">
                <span className="animate-wave absolute inset-0 rounded-full border border-gold" />
                <Play className="ml-1 size-8 fill-current" />
              </span>
            </div>
            <p className="absolute inset-x-0 bottom-5 text-xs font-bold uppercase tracking-[0.16em] text-gold">Vídeo em breve</p>
          </div>
        </Reveal>
        <Reveal className="mt-10"><Cta>QUERO MINHA ANÁLISE ESTRATÉGICA!</Cta></Reveal>
      </div>
    </section>
  );
}

export function Marquee() {
  const items = ["LUCRATIVIDADE", "GESTÃO FINANCEIRA", "COMPRAS", "ESTOQUE", "EXPANSÃO"];
  const row = [...items, ...items, ...items, ...items];
  return (
    <div className="overflow-hidden border-y border-white/10 bg-ink-2 py-5">
      <div className="animate-marquee flex w-max gap-10 whitespace-nowrap text-sm font-extrabold tracking-[0.2em] text-off-white/80">
        {row.map((t, i) => (<span key={i} className="flex items-center gap-10">{t}<span className="text-gold">✦</span></span>))}
      </div>
    </div>
  );
}

/* BLOCO 2 */
export function Problema() {
  const dores = [
    ["Seu supermercado fatura, mas o lucro não acompanha.", "Você trabalha muito e não sabe exatamente quanto sobra no final do mês."],
    ["Você não conhece a rentabilidade de todos os produtos.", "Algumas categorias podem estar operando com margens menores do que imagina."],
    ["Seu estoque consome grande parte do capital de giro.", "Você compra constantemente, mas nem sempre consegue identificar quais mercadorias estão comprometendo seu caixa."],
    ["Você perde dinheiro nas compras.", "Negociações inadequadas, fornecedores e condições comerciais podem estar reduzindo sua margem antes mesmo da mercadoria chegar à prateleira."],
    ["Você não acompanha os principais indicadores.", "Muitas decisões dependem da experiência e da intuição, sem uma análise financeira estruturada."],
    ["Tudo depende de você.", "Além de administrar o supermercado, precisa resolver problemas com funcionários, fornecedores, pagamentos e estoque."],
  ];
  return (
    <section className="bg-paper py-24 text-text-dark md:py-32">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <Reveal delay={80}>
          <h2 className="headline max-w-4xl text-[clamp(2rem,5vw,4.2rem)] uppercase">
            Faturar alto não significa <span className="serif-gold normal-case !text-gold-dark">ter um negócio lucrativo.</span>
          </h2>
        </Reveal>
        <div className="mt-12 grid gap-10 lg:grid-cols-2">
          <Reveal className="space-y-5 text-[17px] leading-relaxed text-muted-paper">
            <p>Você construiu seu supermercado, investiu em estrutura, formou sua equipe, negociou com fornecedores e conquistou clientes.</p>
            <p>Todos os dias, mercadorias entram e saem, o caixa registra vendas e as prateleiras precisam estar abastecidas.</p>
            <p>Mas, apesar de toda essa movimentação, existe uma pergunta fundamental:</p>
            <img src={bege.url} alt="Fagner Venttura analisando números" loading="lazy" className="mt-8 aspect-[4/3] w-full rounded-xl object-cover object-[center_12%]" style={photo} />
          </Reveal>
          <Reveal delay={100}>
            <blockquote className="rounded-xl bg-paper-2 p-8 font-serif text-2xl italic leading-snug text-text-dark md:text-3xl">
              Depois de pagar todas as contas, quanto seu supermercado realmente lucrou?
            </blockquote>
            <div className="mt-6 space-y-4 text-[17px] leading-relaxed text-muted-paper">
              <p>Talvez seu faturamento esteja aumentando, mas o lucro continue praticamente o mesmo.</p>
              <p>Ou pior: as vendas crescem, enquanto as despesas, os desperdícios e a necessidade de capital de giro aumentam na mesma proporção.</p>
              <p>Isso acontece porque administrar um supermercado exige muito mais do que vender mercadorias.</p>
              <p>Você precisa dominar gestão financeira, compras, negociação, estoque, precificação, controle de despesas e planejamento empresarial.</p>
            </div>
          </Reveal>
        </div>
        <Reveal className="mt-20"><h3 className="text-sm font-extrabold tracking-[0.16em] text-gold-dark">VEJA SE VOCÊ SE IDENTIFICA COM ALGUMA DESSAS SITUAÇÕES:</h3></Reveal>
        <div className="mt-8 grid gap-px overflow-hidden rounded-xl border border-text-dark/10 bg-text-dark/10 md:grid-cols-2 lg:grid-cols-3">
          {dores.map(([t, d], i) => (
            <Reveal key={t} delay={i * 60} className="h-full">
              <div className="h-full bg-paper p-7">
                <X className="size-5 text-gold-dark" strokeWidth={2.5} />
                <p className="mt-4 text-lg font-bold leading-snug">{t}</p>
                <p className="mt-2 text-[15px] leading-relaxed text-muted-paper">{d}</p>
              </div>
            </Reveal>
          ))}
        </div>
        <Reveal className="mt-20 grid gap-8 rounded-2xl bg-ink p-4 text-off-white sm:p-8 md:p-12 lg:grid-cols-[1fr_auto] lg:items-end">
          <div>
            <p className="text-lg font-bold text-gold">Agora, pense:</p>
            <p className="mt-4 max-w-3xl text-2xl font-semibold leading-snug tracking-tight md:text-3xl">
              Quanto seu supermercado poderia melhorar seus resultados se você tivesse mais controle sobre compras, estoque, despesas e margens?
            </p>
            <p className="mt-4 text-muted-ink">É exatamente esse desenvolvimento que o VentturãFarm360 pretende ajudar você a construir.</p>
          </div>
          <Cta>QUERO AVALIAR A LUCRATIVIDADE DO MEU SUPERMERCADO!</Cta>
        </Reveal>
      </div>
    </section>
  );
}

/* BLOCO 3 */
export function Margem() {
  const rows = [["R$ 200.000", "R$ 2.000", "R$ 24.000"], ["R$ 300.000", "R$ 3.000", "R$ 36.000"], ["R$ 500.000", "R$ 5.000", "R$ 60.000"], ["R$ 700.000", "R$ 7.000", "R$ 84.000"], ["R$ 1.000.000", "R$ 10.000", "R$ 120.000"]];
  return (
    <section className="grain bg-ink py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <Reveal delay={80}>
          <h2 className="headline max-w-5xl text-[clamp(2rem,5vw,4.2rem)] uppercase">
            Imagine o que representaria melhorar sua margem líquida <span className="serif-gold normal-case">em apenas 1 ponto percentual.</span>
          </h2>
        </Reveal>
        <Reveal className="mt-8 max-w-3xl space-y-4 text-[17px] leading-relaxed text-muted-ink">
          <p>Muitos empresários concentram seus esforços em aumentar o faturamento.</p>
          <p>Mas existe uma oportunidade que merece tanta atenção quanto vender mais: melhorar o resultado financeiro das vendas que seu supermercado já realiza.</p>
          <p>Veja o impacto matemático que uma melhoria de apenas um ponto percentual na margem líquida poderia representar em diferentes níveis de faturamento.</p>
        </Reveal>
        <Reveal className="mt-12 overflow-x-auto rounded-xl border border-white/10 bg-ink-3">
          <p className="border-b border-white/10 px-6 py-4 text-xs font-extrabold tracking-[0.16em] text-gold">PROJEÇÃO ILUSTRATIVA — MELHORIA DE 1 PONTO PERCENTUAL NA MARGEM LÍQUIDA</p>
          <table className="w-full min-w-[560px] text-left">
            <thead className="text-xs uppercase tracking-wider text-muted-ink">
              <tr><th className="px-6 py-4 font-semibold">Faturamento mensal atual</th><th className="px-6 py-4 font-semibold">Lucro adicional hipotético por mês</th><th className="px-6 py-4 font-semibold">Equivalente em 12 meses</th></tr>
            </thead>
            <tbody>
              {rows.map(([a, b, c]) => (
                <tr key={a} className="border-t border-white/10 transition hover:bg-white/[0.03]">
                  <td className="px-6 py-5 text-lg font-semibold">{a}</td>
                  <td className="px-6 py-5 text-lg text-off-white/90">{b}</td>
                  <td className="px-6 py-5 font-serif text-2xl italic text-gold">{c}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </Reveal>
        <div className="mt-16 grid gap-12 lg:grid-cols-2">
          <Reveal>
            <h3 className="headline text-3xl uppercase md:text-4xl">Faça as <span className="serif-gold normal-case">contas.</span></h3>
            <div className="mt-6 space-y-4 text-[17px] leading-relaxed text-muted-ink">
              <p>Um supermercado que atualmente fatura R$ 500 mil por mês teria um lucro adicional hipotético de R$ 5 mil mensais caso conseguisse melhorar sua margem líquida em um ponto percentual, mantendo o mesmo faturamento.</p>
              <p>Isso representaria R$ 60 mil em 12 meses, caso a melhoria fosse mantida durante todo esse período.</p>
              <p>Mas existe uma diferença fundamental entre compreender essa possibilidade e conseguir implementá-la.</p>
              <p className="font-semibold text-off-white">De onde poderia vir essa melhoria?</p>
              <p>Compras mais eficientes, melhor controle do estoque, redução de desperdícios, precificação adequada e acompanhamento das despesas são algumas das áreas que podem influenciar a rentabilidade.</p>
            </div>
          </Reveal>
          <Reveal delay={100}>
            <h3 className="headline text-3xl uppercase md:text-4xl">Crescimento com <span className="serif-gold normal-case">inteligência financeira.</span></h3>
            <div className="mt-6 space-y-4 text-[17px] leading-relaxed text-muted-ink">
              <p>No VentturãFarm360, você terá orientação para compreender seus indicadores, identificar oportunidades e desenvolver um plano de ação compatível com a realidade do seu negócio.</p>
              <p>Porque aumentar o faturamento pode ser importante.</p>
              <p className="text-off-white">Mas transformar vendas em lucro é fundamental para construir uma empresa financeiramente saudável.</p>
            </div>
            <div className="mt-8"><Cta>QUERO DESCOBRIR COMO MELHORAR MINHAS MARGENS!</Cta></div>
          </Reveal>
        </div>
        <p className="mt-14 max-w-4xl border-t border-white/10 pt-6 text-xs leading-relaxed text-muted-paper">
          Os valores apresentados são simulações matemáticas de uma melhoria hipotética de um ponto percentual na margem líquida, mantendo o faturamento constante. Não representam resultados comprovados de participantes nem garantia de desempenho. Os resultados efetivos dependem das condições de cada empresa e da implementação das estratégias.
        </p>
      </div>
    </section>
  );
}

/* BLOCO 4 */
export function Programa() {
  const items = [
    ["6 MESES DE ACOMPANHAMENTO", "Uma jornada empresarial para diagnosticar problemas, organizar prioridades, implementar melhorias e acompanhar indicadores."],
    ["24 ENCONTROS AO VIVO", "Quatro encontros mensais, sendo dois individuais e dois coletivos."],
    ["ORIENTAÇÃO DIRETA DE FAGNER VENTTURA", "Acompanhamento de um contador e empresário com mais de 20 anos de experiência na área contábil."],
    ["DIAGNÓSTICO EMPRESARIAL", "Uma avaliação inicial para identificar os principais gargalos financeiros e operacionais."],
    ["PLANO DE AÇÃO DE 90 DIAS", "Direcionamento estratégico para organizar prioridades e orientar a implementação das primeiras melhorias."],
    ["FERRAMENTAS PRÁTICAS", "Planilhas, modelos, indicadores, checklists e materiais para apoiar a gestão empresarial."],
    ["COMUNIDADE EXCLUSIVA", "Um ambiente para relacionamento e troca de experiências entre empresários."],
  ];
  return (
    <section className="bg-paper py-24 text-text-dark md:py-32">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <Reveal delay={80}>
          <h2 className="headline max-w-5xl text-[clamp(2rem,5vw,4.2rem)] uppercase">
            Um programa empresarial para quem deseja <span className="serif-gold normal-case !text-gold-dark">transformar faturamento em lucro.</span>
          </h2>
        </Reveal>
        <Reveal className="mt-8 max-w-3xl space-y-4 text-[17px] leading-relaxed text-muted-paper">
          <p>O VentturãFarm360 é um programa de acompanhamento de seis meses, desenvolvido prioritariamente para proprietários de supermercados que desejam melhorar a lucratividade, profissionalizar a gestão e identificar oportunidades de expansão.</p>
          <p>A metodologia também pode atender empresários de farmácias e drogarias.</p>
          <p>A proposta reúne conhecimentos em gestão financeira, inteligência contábil, compras estratégicas, estoque e planejamento empresarial.</p>
        </Reveal>
        <Reveal className="mt-16"><h3 className="text-sm font-extrabold tracking-[0.16em] text-gold-dark">O QUE VOCÊ ENCONTRA NO VENTTURÃFARM360?</h3></Reveal>
        <div className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {items.map(([t, d], i) => (
            <Reveal key={t} delay={i * 60} className="h-full">
              <div className="group h-full rounded-xl border border-text-dark/10 bg-off-white p-7 transition duration-300 hover:-translate-y-1 hover:border-gold-dark/40">
                <span className="font-serif text-lg italic text-gold-dark">{String(i + 1).padStart(2, "0")}</span>
                <p className="mt-3 text-lg font-extrabold leading-snug tracking-tight">{t}</p>
                <p className="mt-2 text-[15px] leading-relaxed text-muted-paper">{d}</p>
              </div>
            </Reveal>
          ))}
        </div>
        <Reveal className="mt-16 grid gap-10 lg:grid-cols-[1fr_1fr] lg:items-center">
          <img src={escritorio.url} alt="Fagner Venttura em seu escritório" loading="lazy" className="aspect-[4/3] w-full rounded-xl object-cover" style={photo} />
          <div>
            <h3 className="headline text-3xl uppercase md:text-4xl">Não é apenas mais um <span className="serif-gold normal-case !text-gold-dark">curso sobre gestão empresarial.</span></h3>
            <div className="mt-6 space-y-4 text-[17px] leading-relaxed text-muted-paper">
              <p>O VentturãFarm360 propõe acompanhamento personalizado, com diagnóstico, planejamento e orientação para implementação.</p>
              <p>O objetivo é ajudar você a compreender melhor os números da empresa e utilizar essas informações para desenvolver decisões mais eficientes.</p>
              <p>Você já conhece o funcionamento do seu supermercado.</p>
              <p className="font-semibold text-text-dark">Agora é hora de aprofundar sua visão financeira sobre o negócio que construiu.</p>
            </div>
            <div className="mt-8"><Cta>QUERO CONHECER O VENTTURÃFARM360!</Cta></div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* BLOCO 5 */
export function Fatores() {
  const f = [
    ["COMPRAS E NEGOCIAÇÃO", "Você sabe se está comprando nas melhores condições comerciais disponíveis?", ["A escolha dos fornecedores, os prazos de pagamento e as condições de negociação influenciam diretamente os custos das mercadorias.", "O lucro começa na compra."]],
    ["PRECIFICAÇÃO E MARGENS", "Você conhece a margem de contribuição dos principais produtos do seu supermercado?", ["Uma precificação inadequada pode comprometer a rentabilidade, mesmo quando o volume de vendas é elevado."]],
    ["ESTOQUE E CAPITAL DE GIRO", "Quanto dinheiro está parado em mercadorias de baixa rotatividade?", ["A gestão de estoque exige atenção ao giro, às rupturas, ao excesso de produtos e à necessidade de capital de giro."]],
    ["PERDAS E DESPERDÍCIOS", "Quanto sua empresa perde com produtos vencidos, avarias e falhas operacionais?", ["Pequenos desperdícios, quando acumulados, podem representar um impacto relevante no resultado financeiro."]],
    ["ORGANIZAÇÃO FINANCEIRA", "Você acompanha a DRE, o fluxo de caixa e os principais indicadores da empresa?", ["Sem informações gerenciais organizadas, fica mais difícil compreender a lucratividade e tomar decisões estratégicas."]],
    ["PLANEJAMENTO EMPRESARIAL E EXPANSÃO", "Você possui metas e uma estratégia de crescimento para os próximos meses?", ["Expandir sem avaliar investimentos, riscos e capacidade financeira pode aumentar a complexidade do negócio sem necessariamente melhorar os resultados."]],
  ] as const;
  return (
    <section className="grain bg-ink py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <Reveal delay={80}><h2 className="headline max-w-4xl text-[clamp(2rem,5vw,4.2rem)] uppercase">Nem sempre o problema é <span className="serif-gold normal-case">a falta de vendas.</span></h2></Reveal>
        <Reveal className="mt-8 max-w-3xl space-y-4 text-[17px] leading-relaxed text-muted-ink">
          <p>Muitos empresários acreditam que o caminho para melhorar os resultados é simplesmente vender mais.</p>
          <p>Mas a lucratividade de um supermercado depende de diferentes fatores trabalhando juntos.</p>
        </Reveal>
        <div className="mt-14 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {f.map(([t, q, ps], i) => (
            <Reveal key={t} delay={i * 60} className="h-full">
              <div className="h-full rounded-xl border border-white/10 bg-ink-3 p-7 transition duration-300 hover:-translate-y-1 hover:border-gold/40">
                <span className="font-serif text-4xl italic text-gold">{i + 1}</span>
                <p className="mt-4 text-base font-extrabold tracking-wide">{t}</p>
                <p className="mt-3 text-[17px] font-medium leading-snug text-off-white/90">{q}</p>
                {ps.map((p) => (<p key={p} className="mt-3 text-[15px] leading-relaxed text-muted-ink">{p}</p>))}
              </div>
            </Reveal>
          ))}
        </div>
        <Reveal className="mt-16 flex flex-col items-start gap-8 border-t border-white/10 pt-12 ">
          <p className="max-w-3xl text-2xl font-semibold uppercase leading-snug tracking-tight md:text-3xl">
            A lucratividade começa quando você passa a administrar seu supermercado com <span className="serif-gold normal-case">mais inteligência financeira.</span>
          </p>
          <Cta>QUERO PROFISSIONALIZAR A GESTÃO DO MEU SUPERMERCADO!</Cta>
        </Reveal>
      </div>
    </section>
  );
}

/* BLOCO 6 */
export function Aprender() {
  const g = [
    [Wallet, "GESTÃO FINANCEIRA E LUCRATIVIDADE", ["Compreender custos, despesas e indicadores financeiros.", "Organizar a DRE gerencial e o fluxo de caixa.", "Melhorar o controle das margens.", "Desenvolver estratégias de precificação.", "Acompanhar capital de giro e ponto de equilíbrio."]],
    [ShoppingCart, "COMPRAS E GESTÃO DE ESTOQUE", ["Desenvolver estratégias de compras.", "Melhorar processos de negociação com fornecedores.", "Compreender a Curva ABC.", "Acompanhar giro de estoque e rupturas.", "Identificar oportunidades de redução de perdas e desperdícios."]],
    [TrendingUp, "ESTRATÉGIA E EXPANSÃO EMPRESARIAL", ["Desenvolver planejamento estratégico.", "Estabelecer metas e indicadores.", "Identificar oportunidades de novas receitas.", "Avaliar investimentos e cenários financeiros.", "Conhecer modelos de integração entre supermercados e farmácias."]],
    [Settings, "IMPLEMENTAÇÃO E ACOMPANHAMENTO", ["Organizar processos administrativos e operacionais.", "Desenvolver planos de ação.", "Definir prioridades e responsabilidades.", "Acompanhar indicadores e metas.", "Avaliar resultados e implementar ajustes."]],
  ] as const;
  return (
    <section className="bg-paper py-24 text-text-dark md:py-32">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <Reveal delay={80}><h2 className="headline max-w-5xl text-[clamp(2rem,5vw,4.2rem)] uppercase">Conhecimentos para desenvolver um supermercado <span className="serif-gold normal-case !text-gold-dark">mais organizado, eficiente e lucrativo.</span></h2></Reveal>
        <Reveal className="mt-8 max-w-3xl text-[17px] leading-relaxed text-muted-paper"><p>Durante o acompanhamento, você terá orientação sobre áreas fundamentais para a gestão e o desenvolvimento empresarial.</p></Reveal>
        <div className="mt-14 grid gap-5 md:grid-cols-2">
          {g.map(([Icon, t, list], i) => (
            <Reveal key={t} delay={i * 80} className="h-full">
              <div className="h-full rounded-xl border border-text-dark/10 bg-off-white p-8">
                <p className="flex items-center gap-3 text-lg font-extrabold tracking-tight"><Icon className="size-5 shrink-0 text-gold-dark" />{t}</p>
                <ul className="mt-6 space-y-3">
                  {list.map((l) => (<li key={l} className="flex gap-3 text-[15px] leading-relaxed text-muted-paper"><Check className="mt-0.5 size-4 shrink-0 text-gold-dark" strokeWidth={3} />{l}</li>))}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>
        <Reveal className="mt-16 grid gap-8 rounded-2xl bg-ink p-4 text-off-white sm:p-8 md:p-12 lg:grid-cols-[1fr_auto] lg:items-end">
          <div>
            <h3 className="headline text-3xl uppercase md:text-4xl">Não basta saber <span className="serif-gold normal-case">o que precisa melhorar.</span></h3>
            <p className="mt-5 text-muted-ink">É preciso transformar conhecimento em ações e acompanhar a evolução dessas decisões.</p>
            <p className="mt-3 text-muted-ink">Por isso, o VentturãFarm360 combina orientação, ferramentas e acompanhamento durante seis meses.</p>
          </div>
          <Cta>QUERO APRENDER A ADMINISTRAR MELHOR MEU SUPERMERCADO!</Cta>
        </Reveal>
      </div>
    </section>
  );
}

/* BLOCO 7 */
export function Sobre() {
  return (
    <section className="grain overflow-hidden bg-ink py-24 md:py-32">
      <div className="mx-auto grid max-w-7xl gap-14 px-5 md:px-8 lg:grid-cols-[1fr_1.1fr] lg:items-start">
        <Reveal className="relative">
          <div className="relative mx-auto aspect-square w-full max-w-[520px]">
            <div aria-hidden className="animate-spin-slow absolute inset-0 rounded-full border border-gold/50">
              <span className="absolute top-1/2 -left-1.5 size-3 rounded-full bg-gold" />
            </div>
            <div className="absolute inset-6 overflow-hidden rounded-full bg-ink-3">
              <img src={retrato.url} alt="Fagner Venttura" loading="lazy" className="size-full object-cover object-top" style={photo} />
            </div>
            <div className="absolute right-0 bottom-6 rounded-lg border border-white/10 bg-ink-3/95 px-5 py-4 backdrop-blur-sm">
              <p className="font-serif text-xl italic text-gold">Fagner Venttura</p>
              <p className="mt-1 text-xs text-muted-ink">Gestão Empresarial | Inteligência Financeira | Mercado Farmacêutico</p>
            </div>
          </div>
        </Reveal>
        <div>
          <Reveal delay={80}><h2 className="headline text-[clamp(1.9rem,4vw,3.4rem)] uppercase">Mais de 20 anos de experiência contábil e uma visão empresarial <span className="serif-gold normal-case">sobre lucratividade e expansão.</span></h2></Reveal>
          <Reveal className="mt-8 space-y-4 text-[17px] leading-relaxed text-muted-ink">
            <p className="text-off-white">Fagner Venttura é contador, empresário e idealizador do VentturãFarm360.</p>
            <p>Com mais de 20 anos de experiência na área contábil e aproximadamente sete anos de atuação empresarial na distribuição de medicamentos, reúne conhecimentos relacionados à gestão financeira, planejamento empresarial e análise de oportunidades de negócios.</p>
            <p>Sua experiência deu origem ao VentturãFarm360, metodologia que integra inteligência financeira, gestão estratégica, lucratividade e expansão empresarial.</p>
            <p>No programa, Fagner será responsável por orientar os empresários sobre diagnóstico financeiro, indicadores, compras, estoque, precificação e planejamento estratégico.</p>
            <p>Também compartilhará conhecimentos sobre oportunidades de integração entre supermercados e farmácias, uma das especialidades contempladas pela metodologia.</p>
          </Reveal>
          <Reveal className="mt-10 border-l-2 border-gold pl-6">
            <p className="text-xs font-extrabold tracking-[0.16em] text-gold">SUA FILOSOFIA EMPRESARIAL:</p>
            <p className="mt-3 font-serif text-4xl italic text-off-white md:text-5xl">O lucro começa na compra.</p>
            <div className="mt-5 space-y-3 text-[16px] leading-relaxed text-muted-ink">
              <p>Para Fagner, administrar bem um negócio exige compreender os números que estão por trás das vendas.</p>
              <p>Afinal, não basta movimentar um faturamento expressivo se a operação não gera resultados financeiros compatíveis.</p>
              <p><span className="text-off-white">Seu objetivo:</span> ajudar empresários a identificarem oportunidades de melhoria, tomarem decisões mais fundamentadas e desenvolverem negócios mais eficientes.</p>
            </div>
          </Reveal>
          <Reveal className="mt-10">
            <p className="mb-6 text-sm font-extrabold uppercase tracking-[0.1em] text-off-white/80">Uma visão que combina contabilidade, experiência empresarial e inteligência financeira.</p>
            <Cta>QUERO SER ACOMPANHADO POR FAGNER VENTTURA!</Cta>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

/* BLOCO 8 */
export function ComoFunciona() {
  const meta = [["DURAÇÃO", "6 meses de acompanhamento empresarial."], ["MODALIDADE", "Encontros predominantemente online."], ["FREQUÊNCIA", "4 encontros mensais."], ["TOTAL", "24 encontros ao vivo durante o programa."]];
  const meses = [
    ["MÊS 1 — DIAGNÓSTICO E PLANEJAMENTO", "Avaliação inicial, identificação de gargalos, indicadores prioritários e estruturação do plano de ação."],
    ["MÊS 2 — INTELIGÊNCIA FINANCEIRA", "DRE, fluxo de caixa, custos, despesas, margens, capital de giro e precificação."],
    ["MÊS 3 — EFICIÊNCIA OPERACIONAL", "Compras, fornecedores, estoque, perdas, processos e avaliação inicial do plano de 90 dias."],
    ["MÊS 4 — ESTRATÉGIA E CRESCIMENTO", "Planejamento estratégico, metas e identificação de novas oportunidades de receita."],
    ["MÊS 5 — VIABILIDADE E EXPANSÃO", "Avaliação de investimentos, cenários, integração entre supermercados e farmácias e planejamento de expansão."],
    ["MÊS 6 — CONSOLIDAÇÃO E CONTINUIDADE", "Comparação dos indicadores, avaliação das melhorias, relatório final e plano de continuidade."],
  ];
  const acesso = ["Diagnóstico empresarial inicial.", "Plano de ação individualizado.", "Comunidade exclusiva de empresários.", "Planilhas financeiras e de precificação.", "Ferramentas de controle de custos, despesas e margens.", "Modelos de compras e fornecedores.", "Checklists de estoque e processos operacionais.", "Painel executivo de indicadores.", "Materiais de planejamento estratégico.", "Manual de Gestão e Lucratividade Empresarial.", "Kit de Compras Estratégicas.", "Guia de Oportunidades para Farmácias dentro de Supermercados.", "Plano de Ação Empresarial de 90 Dias.", "Gravações dos encontros coletivos, conforme as condições de privacidade.", "Acompanhamento de indicadores e metas.", "Relatório final e plano de continuidade."];
  return (
    <section className="bg-paper py-24 text-text-dark md:py-32">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <Reveal delay={80}><h2 className="headline max-w-5xl text-[clamp(2rem,5vw,4.2rem)] uppercase">Um programa desenvolvido para acompanhar <span className="serif-gold normal-case !text-gold-dark">a evolução do seu negócio.</span></h2></Reveal>
        <Reveal className="mt-8 max-w-3xl space-y-4 text-[17px] leading-relaxed text-muted-paper">
          <p>O VentturãFarm360 não foi estruturado como um curso que você compra, assiste e precisa descobrir sozinho como aplicar.</p>
          <p>A proposta é oferecer acompanhamento contínuo, com encontros ao vivo, diagnóstico personalizado e ferramentas que apoiem a implementação das estratégias.</p>
        </Reveal>
        <Reveal className="mt-14"><h3 className="text-sm font-extrabold tracking-[0.16em] text-gold-dark">COMO FUNCIONA?</h3></Reveal>
        <div className="mt-6 grid gap-px overflow-hidden rounded-xl border border-text-dark/10 bg-text-dark/10 sm:grid-cols-2 lg:grid-cols-4">
          {meta.map(([k, v]) => (<div key={k} className="bg-off-white p-6"><p className="text-xs font-extrabold tracking-[0.16em] text-gold-dark">{k}</p><p className="mt-3 text-lg font-semibold leading-snug">{v}</p></div>))}
        </div>
        <Reveal className="mt-14"><h3 className="text-sm font-extrabold tracking-[0.16em] text-gold-dark">DISTRIBUIÇÃO DO ACOMPANHAMENTO</h3></Reveal>
        <div className="mt-6 grid gap-5 md:grid-cols-2">
          {([["12", " ENCONTROS INDIVIDUAIS", "Duas reuniões individuais por mês, com duração de até 60 minutos cada, para analisar indicadores, esclarecer dúvidas e acompanhar as necessidades específicas da empresa."], ["12", " ENCONTROS COLETIVOS", "Duas reuniões coletivas por mês, com duração de até 90 minutos cada, destinadas à orientação estratégica, apresentação de ferramentas e compartilhamento de conhecimentos."]] as const).map(([n, t, d]) => (
            <Reveal key={t} className="h-full"><div className="h-full rounded-xl bg-ink p-8 text-off-white"><p className="text-xl font-extrabold"><span className="text-gold">{n}</span>{t}</p><p className="mt-3 text-[15px] leading-relaxed text-muted-ink">{d}</p></div></Reveal>
          ))}
        </div>
        <Reveal className="mt-20"><h3 className="headline text-3xl uppercase md:text-4xl">Sua jornada <span className="serif-gold normal-case !text-gold-dark">durante os seis meses</span></h3></Reveal>
        <ol className="relative mt-10 border-l border-gold-dark/40 pl-8 md:pl-12">
          {meses.map(([t, d], i) => (
            <Reveal key={t} delay={i * 60}>
              <li className="relative pb-10 last:pb-0">
                <span className="absolute top-1.5 -left-[37px] size-3 rounded-full bg-gold-dark ring-4 ring-paper md:-left-[53px]" />
                <p className="text-lg font-extrabold tracking-tight">{t}</p>
                <p className="mt-2 max-w-2xl text-[15px] leading-relaxed text-muted-paper">{d}</p>
              </li>
            </Reveal>
          ))}
        </ol>
        <Reveal className="mt-20"><h3 className="text-sm font-extrabold tracking-[0.16em] text-gold-dark">ALÉM DOS ENCONTROS, VOCÊ TERÁ ACESSO A:</h3></Reveal>
        <ul className="mt-6 grid gap-x-8 gap-y-3 sm:grid-cols-2 lg:grid-cols-3">
          {acesso.map((a) => (<li key={a} className="flex gap-3 text-[15px] leading-relaxed text-text-dark/85"><Check className="mt-0.5 size-4 shrink-0 text-gold-dark" strokeWidth={3} />{a}</li>))}
        </ul>
        <Reveal className="mt-16 grid gap-8 rounded-2xl bg-ink p-4 text-off-white sm:p-8 md:p-12 lg:grid-cols-[1fr_auto] lg:items-end">
          <div>
            <h3 className="headline text-2xl uppercase md:text-3xl">Acompanhamento para quem deseja <span className="serif-gold normal-case">colocar a gestão em prática.</span></h3>
            <p className="mt-4 text-muted-ink">O objetivo é ajudar você a identificar prioridades, desenvolver melhorias e acompanhar os indicadores da empresa durante os seis meses.</p>
          </div>
          <Cta>QUERO CONHECER OS BENEFÍCIOS DO VENTTURÃFARM360!</Cta>
        </Reveal>
      </div>
    </section>
  );
}

/* BLOCO 9 */
export function ParaQuem() {
  const sim = ["Possui um supermercado ou minimercado em funcionamento.", "Administra uma rede de supermercados.", "Deseja melhorar sua margem de lucro.", "Precisa profissionalizar a gestão financeira.", "Quer desenvolver estratégias de compras mais eficientes.", "Deseja melhorar o controle de estoque.", "Busca reduzir perdas e desperdícios.", "Precisa organizar indicadores empresariais.", "Quer administrar melhor o capital de giro.", "Deseja planejar a expansão do negócio.", "Tem interesse em avaliar a implantação de uma farmácia dentro do supermercado.", "Busca acompanhamento para implementar melhorias.", "Está disposto a dedicar tempo e recursos ao desenvolvimento da empresa."];
  const nao = ["Resultados financeiros sem participação e implementação.", "Uma fórmula pronta de enriquecimento.", "Uma consultoria que assuma integralmente a administração do supermercado.", "Uma solução que elimine a necessidade de acompanhamento financeiro.", "Crescimento sem planejamento.", "Implantação completa de uma farmácia sem contratação específica."];
  return (
    <section className="grain bg-ink py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <Reveal delay={80}><h2 className="headline max-w-6xl text-[clamp(1.8rem,4vw,3.4rem)] uppercase">O VentturãFarm360 foi criado principalmente para proprietários de supermercados que desejam melhorar sua lucratividade e <span className="serif-gold normal-case">desenvolver uma gestão mais profissional.</span></h2></Reveal>
        <Reveal className="mt-8 max-w-3xl text-[17px] leading-relaxed text-muted-ink"><p>Se você já possui um supermercado, conquistou clientes e deseja desenvolver uma empresa mais organizada e rentável, o VentturãFarm360 pode fazer sentido para seu momento.</p></Reveal>
        <div className="mt-14 grid gap-5 lg:grid-cols-[1.4fr_1fr]">
          <Reveal className="h-full">
            <div className="h-full rounded-xl border border-gold/30 bg-ink-3 p-8">
              <p className="text-sm font-extrabold tracking-[0.16em] text-gold">O PROGRAMA É INDICADO PARA VOCÊ QUE:</p>
              <ul className="mt-6 grid gap-3 sm:grid-cols-2">
                {sim.map((s) => (<li key={s} className="flex gap-3 text-[15px] leading-relaxed text-off-white/90"><Check className="mt-0.5 size-4 shrink-0 text-gold" strokeWidth={3} />{s}</li>))}
              </ul>
            </div>
          </Reveal>
          <Reveal delay={100} className="h-full">
            <div className="h-full rounded-xl border border-white/10 bg-ink-2 p-8">
              <p className="text-sm font-extrabold tracking-[0.16em] text-muted-ink">O VENTTURÃFARM360 NÃO É PARA QUEM PROCURA:</p>
              <ul className="mt-6 space-y-3">
                {nao.map((s) => (<li key={s} className="flex gap-3 text-[15px] leading-relaxed text-muted-ink"><X className="mt-0.5 size-4 shrink-0" strokeWidth={2.5} />{s}</li>))}
              </ul>
            </div>
          </Reveal>
        </div>
        <div className="mt-5 grid gap-5 md:grid-cols-2">
          <Reveal className="h-full"><div className="h-full rounded-xl border border-white/10 bg-ink-3 p-8">
            <p className="text-lg font-extrabold">E SE VOCÊ FOR PROPRIETÁRIO DE UMA FARMÁCIA OU DROGARIA?</p>
            <div className="mt-4 space-y-3 text-[15px] leading-relaxed text-muted-ink">
              <p>O VentturãFarm360 também contempla conhecimentos aplicáveis à gestão de farmácias e drogarias.</p>
              <p>O programa poderá apoiar a análise de compras, precificação, estoque, capital de giro, indicadores financeiros e oportunidades de melhoria.</p>
              <p>A participação será avaliada conforme as necessidades e o estágio de desenvolvimento do negócio.</p>
            </div>
          </div></Reveal>
          <Reveal delay={100} className="h-full"><div className="h-full rounded-xl border border-white/10 bg-ink-3 p-8">
            <p className="text-lg font-extrabold">E SE VOCÊ ESTIVER PLANEJANDO ABRIR SEU PRIMEIRO SUPERMERCADO?</p>
            <div className="mt-4 space-y-3 text-[15px] leading-relaxed text-muted-ink">
              <p>O programa também poderá avaliar projetos em fase de planejamento, especialmente quando envolverem estudos preliminares de viabilidade e organização financeira.</p>
              <p>Projetos completos de implantação poderão exigir contratação específica.</p>
            </div>
          </div></Reveal>
        </div>
        <Reveal className="mt-16 flex flex-col items-start gap-8 border-t border-white/10 pt-12 ">
          <p className="max-w-3xl text-2xl font-semibold uppercase leading-snug tracking-tight md:text-3xl">O VentturãFarm360 é para quem quer administrar seu negócio com <span className="serif-gold normal-case">mais inteligência financeira.</span></p>
          <Cta>QUERO AVALIAR MEU PERFIL PARA O VENTTURÃFARM360!</Cta>
        </Reveal>
      </div>
    </section>
  );
}

/* BLOCO 10 */
export function Cases() {
  const cases = ["CASE 1 — GESTÃO FINANCEIRA", "CASE 2 — COMPRAS E EFICIÊNCIA OPERACIONAL", "CASE 3 — MERCADO FARMACÊUTICO E EXPANSÃO"];
  return (
    <section className="bg-paper py-24 text-text-dark md:py-32">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <Reveal delay={80}><h2 className="headline max-w-5xl text-[clamp(2rem,5vw,4.2rem)] uppercase">O conhecimento empresarial ganha ainda mais valor <span className="serif-gold normal-case !text-gold-dark">quando é aplicado na prática.</span></h2></Reveal>
        <Reveal className="mt-8 max-w-3xl space-y-4 text-[17px] leading-relaxed text-muted-paper">
          <p>O VentturãFarm360 nasce da experiência contábil e empresarial de Fagner Venttura.</p>
          <p>Sua trajetória reúne conhecimentos relacionados à gestão financeira, planejamento de negócios e mercado farmacêutico.</p>
          <p>Nesta seção, apresentaremos experiências reais que demonstrem como inteligência financeira, gestão de compras e planejamento podem contribuir para o desenvolvimento empresarial.</p>
        </Reveal>
        <div className="mt-12 grid gap-5 md:grid-cols-3">
          {cases.map((c, i) => (
            <Reveal key={c} delay={i * 80} className="h-full">
              <div className="flex h-full flex-col justify-between rounded-xl border border-dashed border-text-dark/20 bg-off-white p-7">
                <p className="text-base font-extrabold tracking-tight">{c}</p>
                <p className="mt-10 font-serif text-sm italic text-muted-paper">Depoimento em breve.</p>
              </div>
            </Reveal>
          ))}
        </div>
        <Reveal className="mt-12"><Cta>QUERO CONHECER O VENTTURÃFARM360!</Cta></Reveal>
      </div>
    </section>
  );
}

/* BLOCO 11 */
const FAQ: [string, string[]][] = [
  ["O que é o VentturãFarm360?", ["É um programa de acompanhamento empresarial de seis meses, desenvolvido para proprietários de supermercados, farmácias e drogarias que desejam melhorar a gestão financeira, identificar oportunidades de lucratividade, profissionalizar processos e planejar o crescimento."]],
  ["Para quem o programa é indicado?", ["Principalmente para proprietários de supermercados em funcionamento que desejam melhorar a lucratividade, organizar indicadores e desenvolver uma gestão mais eficiente.", "O programa também pode atender empresários de farmácias e drogarias."]],
  ["O VentturãFarm360 ajuda supermercados a implantarem farmácias?", ["Sim. O programa aborda oportunidades de integração entre supermercados e farmácias, modelos operacionais, investimentos e avaliação preliminar de viabilidade.", "Estudos completos e projetos especializados de implantação poderão ser contratados separadamente, respeitadas as exigências legais e sanitárias aplicáveis."]],
  ["Quanto tempo dura o programa?", ["O acompanhamento possui duração de seis meses."]],
  ["Quantos encontros estão incluídos?", ["São 24 encontros ao vivo durante o programa, distribuídos em quatro encontros mensais."]],
  ["Os encontros são individuais ou em grupo?", ["O programa combina os dois formatos.", "São 12 encontros individuais e 12 encontros coletivos, realizados predominantemente online."]],
  ["Quem conduz o acompanhamento?", ["Fagner Venttura, contador com mais de 20 anos de experiência na área contábil e aproximadamente sete anos de atuação empresarial na distribuição de medicamentos."]],
  ["Preciso ter um faturamento mínimo para participar?", ["Não existe um faturamento mínimo obrigatório definido nesta etapa.", "A equipe avaliará o momento, as necessidades e a capacidade de implementação de cada empresa durante a qualificação."]],
  ["Vou receber ferramentas para aplicar no meu supermercado?", ["Sim. O programa prevê planilhas gerenciais, ferramentas de precificação, modelos de compras, checklists, painel de indicadores e materiais complementares."]],
  ["O VentturãFarm360 promete aumentar minha margem de lucro?", ["O programa oferece orientação para identificar oportunidades de melhoria financeira, reduzir desperdícios, organizar processos e acompanhar indicadores.", "Os resultados dependem das condições de cada empresa e da implementação das estratégias. Não existe garantia de aumento de lucro ou faturamento."]],
  ["Qual é o investimento para participar?", ["O investimento previsto para o programa de seis meses é de R$ 20.000,00.", "A condição de pagamento proposta é de R$ 5.000,00 de entrada e cinco parcelas mensais de R$ 3.000,00.", "As condições definitivas serão apresentadas pela equipe comercial."]],
  ["Existe alguma garantia?", ["A proposta comercial prevê uma garantia incondicional de reembolso integral durante os primeiros sete dias corridos, conforme as condições contratuais do programa e os direitos legalmente assegurados."]],
  ["O VentturãFarm360 também oferece consultoria para expansão?", ["O programa aborda planejamento estratégico, oportunidades de crescimento e avaliação preliminar de viabilidade.", "Projetos específicos, estudos completos e acompanhamento integral de implantação poderão ser contratados separadamente."]],
  ["Como faço para participar?", ["Preencha o formulário desta página.", "Nossa equipe entrará em contato para conhecer melhor sua empresa, apresentar o funcionamento do VentturãFarm360 e orientar sobre os próximos passos."]],
];

export function Faq() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <section className="grain bg-ink py-24 md:py-32">
      <div className="mx-auto grid max-w-7xl gap-12 px-5 md:px-8 lg:grid-cols-[1fr_1.6fr]">
        <div>
          <Reveal delay={80}><h2 className="headline text-[clamp(2rem,4.5vw,3.6rem)] uppercase">Perguntas <span className="serif-gold normal-case">frequentes</span></h2></Reveal>
        </div>
        <div className="divide-y divide-white/10 border-y border-white/10">
          {FAQ.map(([q, a], i) => {
            const isOpen = open === i;
            return (
              <div key={q}>
                <button type="button" onClick={() => setOpen(isOpen ? null : i)} aria-expanded={isOpen} className="grid w-full grid-cols-[auto_minmax(0,1fr)_auto] items-start gap-4 py-6 text-left">
                  <span className="font-serif text-sm italic text-gold">{String(i + 1).padStart(2, "0")}</span>
                  <span className="text-lg font-semibold leading-snug">{q}</span>
                  {isOpen ? <Minus className="size-5 shrink-0 text-gold" /> : <Plus className="size-5 shrink-0 text-gold" />}
                </button>
                {isOpen && (
                  <div className="space-y-3 pb-6 pl-10 pr-8 text-[16px] leading-relaxed text-muted-ink">
                    {a.map((p) => (<p key={p}>{p}</p>))}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/* BLOCO 12 */
export function ChamadaFinal() {
  const lista = ["24 encontros ao vivo.", "12 encontros individuais com Fagner Venttura.", "Diagnóstico empresarial personalizado.", "Plano de ação de 90 dias.", "Gestão financeira e lucratividade.", "Estratégias de compras e negociação.", "Controle de estoque e redução de desperdícios.", "Planejamento empresarial e expansão.", "Conhecimentos sobre farmácias dentro de supermercados.", "Ferramentas práticas.", "Acompanhamento de indicadores.", "Comunidade exclusiva."];
  return (
    <section className="relative overflow-hidden bg-ink-2 py-24 md:py-32">
      <img src={terno.url} alt="" aria-hidden loading="lazy" className="absolute inset-y-0 right-0 hidden h-full w-1/2 object-cover object-top opacity-50 lg:block" style={photo} />
      <div aria-hidden className="absolute inset-0 hidden bg-linear-to-r from-ink-2 via-ink-2/95 to-ink-2/40 lg:block" />
      <div className="relative mx-auto max-w-7xl px-5 md:px-8">
        <div className="max-w-3xl">
          <Reveal><h2 className="headline text-[clamp(2rem,5vw,4rem)] uppercase">Seu supermercado pode estar deixando <span className="serif-gold normal-case">dinheiro na mesa todos os meses.</span></h2></Reveal>
          <Reveal delay={80}><p className="mt-6 text-lg font-extrabold uppercase tracking-tight text-off-white/90">Mas melhorar a lucratividade não depende apenas de vender mais.</p></Reveal>
          <Reveal className="mt-8 space-y-4 text-[17px] leading-relaxed text-muted-ink">
            <p>Você já dedicou tempo, recursos e energia para construir seu negócio.</p>
            <p>Investiu em estrutura, contratou funcionários, negociou com fornecedores e conquistou clientes.</p>
            <p>Agora, chegou o momento de desenvolver ainda mais sua capacidade de administrar os números da empresa.</p>
            <p>Imagine seu supermercado com indicadores financeiros organizados, compras mais estratégicas, margens acompanhadas e processos operacionais mais eficientes.</p>
            <p>E imagine poder avaliar novas oportunidades de receita, como a implantação de uma farmácia dentro do supermercado, com mais planejamento e inteligência financeira.</p>
            <p className="text-off-white">O VentturãFarm360 foi criado para ajudar você a desenvolver esse caminho.</p>
          </Reveal>
          <Reveal className="mt-12 rounded-xl border border-gold/30 bg-ink/70 p-8 backdrop-blur-sm">
            <p className="text-sm font-extrabold tracking-[0.16em] text-gold">DURANTE 6 MESES, VOCÊ TERÁ ACESSO A:</p>
            <ul className="mt-6 grid gap-3 sm:grid-cols-2">
              {lista.map((l) => (<li key={l} className="flex gap-3 text-[15px] text-off-white/90"><Check className="mt-0.5 size-4 shrink-0 text-gold" strokeWidth={3} />{l}</li>))}
            </ul>
          </Reveal>
          <Reveal className="mt-12">
            <p className="text-xs font-extrabold tracking-[0.16em] text-gold">O OBJETIVO É CLARO:</p>
            <p className="mt-4 text-2xl font-bold uppercase leading-snug tracking-tight md:text-3xl">Ajudar você a transformar a gestão do seu supermercado em até 90 dias e identificar oportunidades para melhorar sua lucratividade!</p>
            <p className="mt-5 text-muted-ink">Com seis meses de acompanhamento para desenvolver uma gestão financeira mais estruturada, implementar melhorias e avaliar novas oportunidades de crescimento.</p>
            <p className="mt-3 text-off-white">Seu próximo passo é descobrir se o VentturãFarm360 faz sentido para o momento atual da sua empresa.</p>
            <div className="mt-8"><Cta>QUERO MINHA ANÁLISE ESTRATÉGICA!</Cta></div>
            <p className="mt-4 text-sm text-muted-ink">Preencha o formulário e converse com nossa equipe para conhecer os detalhes do programa.</p>
          </Reveal>
          <p className="mt-14 border-t border-white/10 pt-6 text-xs leading-relaxed text-muted-paper">
            O VentturãFarm360 oferece acompanhamento estratégico e educacional. Os resultados dependem das características de cada empresa, das condições de mercado e da implementação das estratégias. Não existe garantia de faturamento, lucro ou retorno financeiro específico.
          </p>
        </div>
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="border-t border-white/10 bg-ink py-14">
      <div className="mx-auto grid max-w-7xl gap-10 px-5 md:px-8 lg:grid-cols-[1fr_1fr]">
        <div>
          <p className="text-xl font-black tracking-wide">VENTTURÃ<span className="text-gold">FARM360</span></p>
          <p className="mt-3 text-sm font-semibold text-off-white/90">Programa de Transformação Empresarial, Lucratividade e Expansão.</p>
          <p className="mt-3 max-w-md text-sm leading-relaxed text-muted-ink">Gestão estratégica, inteligência financeira, compras, estoque, lucratividade e oportunidades de expansão para supermercados, farmácias e drogarias.</p>
          <p className="mt-3 text-sm text-muted-ink">Idealização e realização: Fagner Venttura.</p>
        </div>
        <div className="flex flex-col gap-6 lg:items-end">
          <img src={logo} alt="Fagner Venttura" loading="lazy" className="h-10 w-auto" />
          <div className="flex gap-6 text-sm text-muted-ink">
            <span>Política de Privacidade</span>
            <span>Termos e Condições</span>
          </div>
          <div className="text-xs text-muted-paper lg:text-right">
            <p>© 2026 VentturãFarm360. Todos os direitos reservados.</p>
            <p className="mt-1">Desenvolvido por Omnia Inteligência Digital</p>
          </div>
        </div>
      </div>
    </footer>
  );
}

/* ECOSSISTEMA VENTTURÃ */
export function Ecossistema() {
  const s = [
    ["01", "VentturãFarm360", "GESTÃO E EXPANSÃO", "Metodologia de gestão estratégica, lucratividade, eficiência operacional e expansão empresarial.", ["Compras, estoques e precificação", "Eficiência operacional e lucratividade", "Estratégia de crescimento"]],
    ["02", "Ventturã Finance", "INTELIGÊNCIA FINANCEIRA", "Sistema de inteligência financeira e viabilidade empresarial, contemplando diagnóstico financeiro, DRE gerencial, projeções de fluxo de caixa, indicadores de desempenho, análise de investimentos e painéis executivos.", ["DRE e fluxo de caixa de 60 meses", "Capital de giro e indicadores", "Análise de investimentos"]],
    ["03", "Ventturã Tax", "INTELIGÊNCIA TRIBUTÁRIA", "Sistema de inteligência e planejamento tributário, contemplando simulações de regimes tributários, comparação de cenários e análise dos impactos da reforma tributária.", ["Comparação de regimes tributários", "Simulação de carga tributária", "Reforma tributária: IBS e CBS"]],
  ] as const;
  return (
    <section className="grain relative overflow-hidden bg-ink-2 py-24 md:py-32">
      <div className="pointer-events-none absolute left-1/2 top-0 h-px w-2/3 -translate-x-1/2 bg-linear-to-r from-transparent via-gold/60 to-transparent" />
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <Reveal delay={80}><h2 className="headline max-w-5xl text-[clamp(2rem,5vw,4.2rem)] uppercase">Ecossistema Ventturã de <span className="serif-gold normal-case">Inteligência Empresarial.</span></h2></Reveal>
        <Reveal className="mt-8 max-w-3xl text-[17px] leading-relaxed text-muted-ink"><p>Gestão estratégica, inteligência financeira e planejamento tributário em uma única metodologia.</p></Reveal>
        <div className="mt-14 grid gap-5 lg:grid-cols-3">
          {s.map(([n, name, tag, desc, list], i) => (
            <Reveal key={name} delay={i * 90} className="h-full">
              <div className="group flex h-full flex-col rounded-2xl border border-gold/20 bg-ink p-8 transition duration-300 hover:-translate-y-1 hover:border-gold/60">
                <div className="flex items-baseline justify-between">
                  <span className="font-serif text-5xl italic text-gold">{n}</span>
                  <span className="text-[11px] font-extrabold tracking-[0.16em] text-gold">{tag}</span>
                </div>
                <p className="mt-6 text-2xl font-extrabold tracking-tight">{name}</p>
                <div className="mt-4 h-px w-12 bg-gold transition-all duration-300 group-hover:w-24" />
                <p className="mt-5 text-[15px] leading-relaxed text-muted-ink">{desc}</p>
                <ul className="mt-6 space-y-3 border-t border-white/10 pt-6">
                  {list.map((l) => (<li key={l} className="flex gap-3 text-[15px] text-off-white/90"><Check className="mt-0.5 size-4 shrink-0 text-gold" strokeWidth={3} />{l}</li>))}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>
        <Reveal className="mt-16 flex flex-col items-center gap-8 border-t border-white/10 pt-12 text-center">
          <p className="max-w-3xl text-2xl font-semibold uppercase leading-snug tracking-tight md:text-3xl">Mais inteligência para decidir. <span className="serif-gold normal-case">Mais eficiência para crescer.</span></p>
          <Cta>QUERO CONHECER O ECOSSISTEMA VENTTURÃ!</Cta>
        </Reveal>
      </div>
    </section>
  );
}
