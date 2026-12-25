# Portfolio site

Next.js 16 (App Router, Tailwind 4). All the text lives in two files, so most edits never touch a component:

- `src/content/profile.ts`: bio, education, contact links, certifications, the skill list
- `src/content/projects.ts`: the four projects in timeline order (`step`), with story, metrics, "what this unlocked" and the skills each one introduced

A skill links to the first project that lists it in `skillsGained`. The name must match the one in `skillGroups`.

## Run

Node is installed at `~/.local/node-v26.15.1-darwin-arm64` (not on PATH by default):

```bash
export PATH=~/.local/node-v26.15.1-darwin-arm64/bin:$PATH
npm run dev      # http://localhost:3000
npm run build    # production build; also checks types
npm run lint
```

## Robot simulator replay

The robot page embeds `public/robot-sim/index.html`, built from the simulator's replay page. It shows one run and no street picker.
After re-recording the runs (`python3 simulation/export_traces.py` in the robot code folder):

```bash
node scripts/sync-robot-sim.mjs                            # the Figure 1 sample map (default)
node scripts/sync-robot-sim.mjs --street="Straight street"  # a different single run
```

By default it reads `../211 final project code - v26/simulation/web`; pass another path as the first argument.

## Files

- `public/Andrew_Tomajian_CV.pdf`: the downloadable CV (replace it to update)
- `public/projects/robot/`: photos from the ECSE 211 lab report
- `src/app/opengraph-image.tsx`: the link-preview image
- `profile.siteUrl`: the live address (used for link previews); update it if you add a custom domain

## Deploying

The repo is connected to the Vercel project `andrew-0f50/portfolio`: every push to `main` deploys to production, and other branches get preview links.
