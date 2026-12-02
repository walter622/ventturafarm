import { createFileRoute, Link } from "@tanstack/react-router";
import { Check } from "lucide-react";
import logo from "@/assets/logo-fundo-escuro.svg";

export const Route = createFileRoute("/obrigado")({
  head: () => ({
    meta: [
      { title: "Obrigado pelo contato | VentturãFarm360" },
      { name: "description", content: "Recebemos seu cadastro. Nossa equipe entrará em contato em breve." },
      { name: "robots", content: "noindex" },
    ],
  }),
  component: Obrigado,
});

function Obrigado() {
  return (
    <main className="grain relative flex min-h-screen items-center justify-center overflow-hidden bg-ink px-5 py-20 text-off-white antialiased">
      <div aria-hidden className="pointer-events-none absolute -top-40 left-1/2 size-[600px] -translate-x-1/2 rounded-full bg-gold/10 blur-[140px]" />
      <div className="relative flex max-w-xl flex-col items-center text-center">
        <img src={logo} alt="Fagner Venttura" className="h-10 w-auto" />
        <span className="mt-12 grid size-16 place-items-center rounded-full bg-gold text-ink"><Check className="size-8" strokeWidth={3} /></span>
        <h1 className="headline mt-8 text-[clamp(2rem,6vw,3.2rem)] uppercase">
          Obrigado pelo <span className="serif-gold normal-case">seu contato!</span>
        </h1>
        <p className="mt-6 text-lg leading-relaxed text-off-white/90">
          Recebemos seu cadastro com sucesso. Em breve, nossa equipe entrará em contato pelo WhatsApp para conhecer melhor sua empresa e apresentar os próximos passos do VentturãFarm360.
        </p>
        <Link to="/" className="mt-10 text-sm font-semibold text-gold underline-offset-4 hover:underline">Voltar para a página inicial</Link>
      </div>
    </main>
  );
}
