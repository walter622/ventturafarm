import { createFileRoute } from "@tanstack/react-router";
import {
  Header, Hero, Video, Marquee, Problema, Margem, Programa, Fatores, Ecossistema, Aprender, Sobre, ComoFunciona, ParaQuem, Cases, Faq, ChamadaFinal, Footer,
} from "@/components/landing/Sections";

const title = "VentturãFarm360 — Do faturamento ao lucro | Fagner Venttura";
const description =
  "Programa de 6 meses com 24 encontros ao vivo para transformar a gestão do seu supermercado e descobrir oportunidades para aumentar sua lucratividade.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <main className="min-h-screen bg-ink text-off-white antialiased">
      <Header />
      <Hero />
      <Video />
      <Marquee />
      <Problema />
      <Ecossistema />
      <Margem />
      <Programa />
      <Fatores />
      <Aprender />
      <Sobre />
      <ComoFunciona />
      <ParaQuem />
      <Cases />
      <Faq />
      <ChamadaFinal />
      <Footer />
    </main>
  );
}
