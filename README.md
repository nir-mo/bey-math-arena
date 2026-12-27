# Bey Math Arena 🌀

Build your own beyblade, travel Bey Island, and battle 21 opponents — but first,
charge your launch by solving math questions! Correct answers add spin power;
parts, math, and a bit of luck decide every battle.

Designed confidence-first: losing never costs points, questions start tiny and
grow very gently, and good math can beat a stronger beyblade.

- Start with 300 Bey Points. Stronger opponents pay more: first victories pay
  30–130 BP, rematches pay 10–50 BP and ask one extra question — so farming the
  weakest enemy is always the worst deal, and moving forward always pays best.
- Buy and equip blades, discs, and tips in the Workshop (19 parts).
- Questions are two-number equations (+ and −, never negative) starting with
  numbers up to 5, growing +2 per opponent up to the parent-set max (default 50).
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
