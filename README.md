# Code Red 2026

React/Vite event website for E-Cell BMSIT&M’s national student product sprint.

## Development

Run `npm install` and `npm run dev`.

## Production and verification

Run `npm run build`, `npm run lint`, `npm run check:seo`, then `npm run preview`.

The build generates client assets and pre-renders `/`, `/about`, `/tracks`, `/prizes`, `/sponsors` and `/faq`, plus a custom 404 page, `robots.txt` and `sitemap.xml`. Set the Vercel root to this repository and use `dist` as the build output. This lets Vercel deploy both the website and the Round 2 API. The build requires Node.js compatible with Vite 8.

`src/seo.js` holds the canonical production origin and page metadata. Update it when moving to an approved custom domain. React hydrates the static HTML and updates metadata during navigation. Vercel configuration uses static routes rather than a blanket SPA rewrite, so unknown URLs can return 404.

See [SEO-PLAN.md](SEO-PLAN.md) for the audit, prioritized content and discovery work, release checks and measurement plan.

## Round 2 judging queues

The public six-track directory is at `/round2`. Startup Track opens a directory of its four startup tracks. Each of those tracks opens its own board with all its problem-statement panels. Admins and panel volunteers share the sign-in at `/admin`. Staff publish the presenting team or mark the panel complete.

Set `CODERED_MONGODB_URI` in `.env.local` for local development and in the Vercel project environment for deployment. The server uses the `codered26_round2` database. The Vercel deployment needs the project root with `api/round2.js` as well as the generated static `dist` output.

```sh
npm run round2:draft -- round2-schedule.json
npm run round2:import -- round2-schedule.json
npm run round2:staff -- admin <username>
npm run round2:staff -- volunteer <username> <panel-id>
```

Generate the draft, then edit its team arrays into the approved speaking order before importing. The draft uses the Round 1 shortlist and includes a key for every panel. Empty arrays leave a panel pending. MyStartupWave assignments follow the PS numbers in Results. Later imports can update panels that have not started. Omitted panel keys keep their current schedule and queue position.

Use the panel ID from the schedule JSON when creating a volunteer. Each account creation prints a generated password once. Share it privately with the account holder.
