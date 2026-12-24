# Bey Math Arena 🌀

Build your own beyblade, travel Bey Island, and battle 13 opponents — but first,
charge your launch by solving math questions! Correct answers add spin power;
parts, math, and a bit of luck decide every battle.

- Start with 300 Bey Points: **+50** per win, **−20** per loss.
- Buy and equip blades, discs, and tips in the Workshop.
- Questions automatically get harder against later opponents (and charge more).
- Earn 2000 BP in total to challenge **Zeus** on Olympus.
- Parent Settings (behind a parents-only gate): math operations, number range,
  questions per battle, sounds, reset.

## Development

```sh
npm install
npm run dev    # local dev server on http://localhost:8090
npm test       # run tests
npm run build  # production build
```

Built with React, TypeScript, Vite, and Tailwind. All artwork is inline SVG and
all sounds are synthesized with WebAudio — no asset files.
