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

## DataLens site
- Desktop and mobile About navigation share one disclosure component with separate instance IDs. Why: nested links retain consistent keyboard and dismissal behavior across screen sizes.
- Migrated site UI lives in src/site/ as plain .jsx (allowJs, unchecked); route files in src/routes stay thin .tsx wrappers. Why: ported as-is from the original Vite app.
- Contact form posts JSON to import.meta.env.VITE_FORM_ENDPOINT (external service kept from the original). Why: preserved provider.
- Industry recommendations reference stable product/project IDs in site data; portfolio hash links reveal filtered-out targets before scrolling. Why: recommendations remain navigable without duplicating project pages.
- Reveal animations target individual items with deferred initial rendering. Why: tall sections and direct hash navigation must never leave content invisible.
- Contact link normalization and bounded external enquiry requests live in the browser-safe site contact helper. Why: shared links stay valid and failed providers cannot leave submission pending forever.
- News and blog share a browser-safe editorial data module and article cards; full stories retain the existing /insights/$slug URLs. Why: one catalogue powers both views without breaking previous article links.
- Scroll animations use AOS plus the browser-safe re-arm helper with untransformed layout coordinates and explicit anchor-placement thresholds; sections opting in must not also use data-r on the same element. Why: replay in both directions without translated intersection bounds causing flicker or ignoring the requested trigger point.
- Founder portraits use data-scroll-entry with the shared scroll helper, not data-aos; entry keyframes animate their images while figures stay visible. Why: AOS stylesheet ordering or initialization must never hide the photos.
- Import ScrambleTextPlugin dynamically inside the hero effect, reserve each word's original layout size beneath its animated text, and fade each word in sliding from the right (opacity 0 with a positive x offset easing to its resting place, immediateRender false) in the same timeline as its scramble; trigger replay from the headline's center with clearance for the fixed header; scrolling inside that range restarts a completed scramble, never one still playing. Why: worker imports stay safe, text stays stable, the reveal reads as a right-side fade, and both continued scrolling and scroll return replay without interrupting the reveal.
- Hero background images live in a separate slideshow with loaded-image guards, six-second crossfades, pause and selection controls, and automatic rotation disabled for reduced motion; the visible frame drifts in (scale up) across its dwell and holds that scale while fading out. Why: background changes stay independent of headline and button animations, never reveal unloaded frames, remain visitor-controlled, and the outgoing frame never snaps back mid-fade.
- Theme (light/dark/system) lives in src/site/lib/theme.js: a head boot script sets html.light/.dark before paint, and html.light overrides the palette tokens in styles.css; image-backed areas use .theme-dark. Why: no flash and one palette source.
- Magnetic pull for all other buttons is one delegated document listener in src/site/lib/magnetic.js (started in __root), hero CTAs included; it tracks with gsap.to overwrite from the untransformed center and returns with elastic.out; buttons use transition-colors so CSS never fights GSAP transforms. Why: one consistent effect without per-component wiring.
- Translucent artwork backdrops sit in a relative overflow-hidden wrapper with the Section given relative z-10; a light-on-white line image uses invert+screen in dark theme and multiply in light theme (.lines-backdrop). Why: the artwork never covers content and its white background never washes out either theme.
- Navbar corner decorations are non-interactive, suspended below the bar, hidden while the mobile menu is open, and stop moving for reduced motion. Why: decorative motion must not obstruct navigation or accessibility.
