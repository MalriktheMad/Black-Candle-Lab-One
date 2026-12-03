import assert from "node:assert/strict";
import { access, readFile } from "node:fs/promises";
import test from "node:test";

const projectRoot = new URL("../", import.meta.url);

test("keeps the Orbital Explorer prototype wired to its required assets", async () => {
  const [component, game, controls, config, world, layout] = await Promise.all([
    readFile(new URL("app/OrbitalExplorerLab.tsx", projectRoot), "utf8"),
    readFile(new URL("app/game/LabZeroTest.ts", projectRoot), "utf8"),
    readFile(new URL("app/game/controls.ts", projectRoot), "utf8"),
    readFile(new URL("app/game/config.ts", projectRoot), "utf8"),
    readFile(new URL("app/game/world.ts", projectRoot), "utf8"),
    readFile(new URL("app/layout.tsx", projectRoot), "utf8"),
    access(new URL("public/candlewick.png", projectRoot)),
    access(new URL("public/Candlewick/candlewick1.png", projectRoot)),
    access(new URL("public/Candlewick/candlewick2.png", projectRoot)),
    access(new URL("public/Candlewick/candlewick3.png", projectRoot)),
    access(new URL("public/models/orbital-explorer.glb", projectRoot)),
  ]);

  assert.match(component, /AnimatedBrand/);
  assert.match(component, /MovementControls/);
  assert.match(game, /OrbitControls/);
  assert.match(controls, /Math\.hypot/);
  assert.match(config, /\/models\/orbital-explorer\.glb/);
  assert.match(world, /MODEL_URL/);
  assert.match(world, /candlewick\.png/);
  assert.match(layout, /Orbital Explorer Field Test/);
});
