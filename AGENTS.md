<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.

## What Lovable manages

Rules outside this block are the project's own. Change the pieces below in
Lovable, not by hand. With the [Lovable MCP](https://mcp.lovable.dev)
connected, `send_message` asks Lovable to do it; otherwise ask the user to
use the editor.

- **Database.** Do not add or edit `supabase/migrations/` or `drizzle/`.
  Ask Lovable to change the schema.
- **Generated files.** Do not edit a file whose header says it is automatically
  generated.
- **AI gateway.** Keep model calls on Lovable's gateway, and keep
  `LOVABLE_API_KEY` out of browser code.
- **Connectors.** Lovable provides native connectors. `list_connectors` shows
  which are enabled; `add_connector` only returns the dashboard link. When a
  connector is enabled, calls go through the connector gateway and need
  `LOVABLE_API_KEY`. When Lovable does not provide one, users can bring their
  own key and store it in Secrets.
- **Secrets.** Lovable manages them. Do not put secret values in the repo.
<!-- LOVABLE:END -->

## Landing page
- Lead form inserts directly from the browser into `lead_submissions` (anon insert-only RLS, no read grants) — keeps leads stored without a server function.
- Landing sections live in `src/components/landing/`; copy is verbatim from the client's LP doc, so don't paraphrase it.
- Scroll reveals use React state + IntersectionObserver (`Reveal`); the first screen (hero/form) must not be wrapped in it so it renders visible on load.
- Hero holds only headline + form; the sales video lives in its own `Video` section right after it (client asked to declutter the first screen).
- No eyebrow/kicker labels above section titles and no emojis in copy (client request).
- CTA buttons (`btn-gold`) stay on one line (nowrap + fluid font size) and pulse.
- After a successful lead insert the form navigates to `/obrigado` (noindex thank-you page) — gives a dedicated URL for pixel/conversion tracking.
