import { useState, type FormEvent } from "react";
import { z } from "zod";
import { ArrowRight, Check, Loader2 } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";

export const FATURAMENTO = [
  "Até R$ 100 mil.",
  "Acima de R$ 100 mil até R$ 300 mil.",
  "Acima de R$ 300 mil até R$ 500 mil.",
  "Acima de R$ 500 mil até R$ 1 milhão.",
  "Acima de R$ 1 milhão.",
] as const;

const schema = z.object({
  nome: z.string().trim().min(2, "Informe seu nome completo.").max(120),
  email: z.string().trim().email("Informe um e-mail válido.").max(255),
  whatsapp: z.string().trim().regex(/^[\d\s()+-]{10,20}$/, "Informe seu WhatsApp com DDD."),
  instagram_site: z.string().trim().min(2, "Informe o Instagram ou site.").max(255),
  faturamento: z.enum(FATURAMENTO, { message: "Selecione o faturamento mensal." }),
});

const field =
  "w-full rounded-[7px] border border-white/15 bg-ink px-4 py-3.5 text-[15px] text-off-white placeholder:text-muted-ink/60 outline-hidden transition focus:border-gold";

export function LeadForm() {
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [status, setStatus] = useState<"idle" | "sending" | "done" | "error">("idle");

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const raw = Object.fromEntries(new FormData(e.currentTarget));
    const parsed = schema.safeParse(raw);
    if (!parsed.success) {
      const errs: Record<string, string> = {};
      for (const issue of parsed.error.issues) {
        const k = String(issue.path[0] ?? "");
        if (!errs[k]) errs[k] = issue.message;
      }
      setErrors(errs);
      return;
    }
    setErrors({});
    setStatus("sending");
    const { error } = await supabase.from("lead_submissions").insert(parsed.data);
    setStatus(error ? "error" : "done");
  }

  if (status === "done") {
    return (
      <div className="flex flex-col items-center gap-4 py-10 text-center" role="status">
        <span className="grid size-14 place-items-center rounded-full bg-gold text-ink"><Check className="size-7" /></span>
        <p className="text-xl font-bold">Cadastro recebido!</p>
        <p className="max-w-xs text-muted-ink">Nossa equipe entrará em contato para conhecer melhor sua empresa.</p>
      </div>
    );
  }

  const err = (k: string) => errors[k] && <p className="mt-1.5 text-xs text-gold-light">{errors[k]}</p>;

  return (
    <form onSubmit={onSubmit} noValidate className="space-y-4">
      <div>
        <label htmlFor="nome" className="mb-1.5 block text-sm font-semibold">Nome completo</label>
        <input id="nome" name="nome" className={field} placeholder="Digite seu nome" autoComplete="name" />
        {err("nome")}
      </div>
      <div>
        <label htmlFor="email" className="mb-1.5 block text-sm font-semibold">E-mail</label>
        <input id="email" name="email" type="email" className={field} placeholder="Digite seu melhor e-mail" autoComplete="email" />
        {err("email")}
      </div>
      <div>
        <label htmlFor="whatsapp" className="mb-1.5 block text-sm font-semibold">WhatsApp</label>
        <input id="whatsapp" name="whatsapp" type="tel" className={field} placeholder="Digite seu WhatsApp com DDD" autoComplete="tel" />
        {err("whatsapp")}
      </div>
      <div>
        <label htmlFor="instagram_site" className="mb-1.5 block text-sm font-semibold">Instagram ou site da empresa</label>
        <input id="instagram_site" name="instagram_site" className={field} placeholder="Digite o @ do Instagram ou o endereço do site" />
        {err("instagram_site")}
      </div>
      <fieldset>
        <legend className="mb-2 text-sm font-semibold">Qual é o faturamento mensal atual da sua empresa?</legend>
        <div className="grid gap-2">
          {FATURAMENTO.map((f) => (
            <label key={f} className="flex cursor-pointer items-center gap-3 rounded-[7px] border border-white/10 bg-ink px-4 py-3 text-sm text-muted-ink transition has-checked:border-gold has-checked:text-off-white">
              <input type="radio" name="faturamento" value={f} className="accent-gold" />
              {f}
            </label>
          ))}
        </div>
        {err("faturamento")}
      </fieldset>
      <button type="submit" disabled={status === "sending"} className="btn-gold w-full">
        {status === "sending" ? <Loader2 className="size-4 animate-spin" /> : null}
        <span>👉 QUERO MINHA ANÁLISE ESTRATÉGICA!</span>
        <ArrowRight className="size-4" strokeWidth={2.5} />
      </button>
      {status === "error" && <p className="text-sm text-gold-light">Não foi possível enviar agora. Tente novamente em instantes.</p>}
      <p className="text-xs leading-relaxed text-muted-ink">
        O cadastro não garante a participação no programa. Nossa equipe avaliará a compatibilidade do VentturãFarm360 com o momento da sua empresa.
      </p>
      <p className="text-xs leading-relaxed text-muted-ink/80">
        Ao enviar seus dados, você concorda em receber contato da equipe VentturãFarm360. Consulte nossa Política de Privacidade.
      </p>
    </form>
  );
}
