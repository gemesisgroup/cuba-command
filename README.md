![CUBA COMMAND](brand/banner_1500x600.png)

# CUBA COMMAND

A free war game in the browser. Pick USA or Cuba, run your cities, keep the lights on, build an arsenal and fly the drones in yourself.

**Play: https://cubacommand.fun**

It is an arcade parody. Not a call to anything, no link to any government.

## What is in the game

- A 3D map of the Florida Strait with cities, oil rigs and hurricanes
- An economy of cash, fuel and electric power, 10 kinds of buildings with 3 levels
- 7 weapons, from cheap decoys to hypersonic missiles, plus a superweapon for each side
- First-person drone strikes through an analog video link, and an anti-air gun you fire by hand
- News, orders and DEFCON stages that change the match. A war lasts up to 9 minutes

## How it is built

| Folder | What it holds |
|---|---|
| `public/` | The site. No framework. `sim.js` is the whole rule engine: pure, seeded, runs in Node |
| `src/` | The three.js scenes: map, drone, gun. Bundled into `public/flight.js` |
| `worker/` | Cloudflare Worker and one Durable Object: live score, predictions, wallet login by signature |
| `models/` | The 3D models, built by script with Baku (headless Blender) |
| `film/` | The trailer, rendered from the same 3D scenes, with its synthesised score |
| `tools/` | Balance simulator, server tests, map builder, admin command line |

## Run it

```sh
npx serve public -l 3990     # the game alone
npx wrangler dev             # with the server part, needs .env.example copied to .dev.vars
node tools/balance.mjs 80    # AI against AI, checks that both sides can win
```

To rebuild the 3D bundle: `sh tools/build-flight.sh DIR`, where `DIR` has `node_modules/three` (0.188). Needs Bun.

## Token

$CUBACOM. There is no contract address yet. When there is one, it will be published on https://cubacommand.fun. Do not trust an address from anywhere else.

## Credits

Map: Natural Earth and NASA Visible Earth. Surface materials: Poly Haven (CC0). Sounds: Freesound, CC0, listed in `sfx-src/SOURCES.md`. Fonts: Sofia Sans, Spline Sans Mono and VT323 (SIL Open Font License). 3D: three.js (MIT).
