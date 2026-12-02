CREATE TABLE public.lead_submissions (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  nome text NOT NULL,
  email text NOT NULL,
  whatsapp text NOT NULL,
  instagram_site text NOT NULL,
  faturamento text NOT NULL,
  created_at timestamptz NOT NULL DEFAULT now()
);
GRANT INSERT ON public.lead_submissions TO anon, authenticated;
GRANT ALL ON public.lead_submissions TO service_role;
ALTER TABLE public.lead_submissions ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Anyone can submit a lead" ON public.lead_submissions FOR INSERT TO anon, authenticated
WITH CHECK (char_length(nome) BETWEEN 1 AND 120 AND char_length(email) BETWEEN 3 AND 255 AND char_length(whatsapp) BETWEEN 8 AND 30 AND char_length(instagram_site) BETWEEN 1 AND 255 AND char_length(faturamento) BETWEEN 1 AND 80);