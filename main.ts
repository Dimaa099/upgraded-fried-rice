// The Seriously Upgraded Fried Rice Recipe — make.fun entry.
// Writes one complete, original fried rice recipe as a single line of
// text to /output/entry.txt (Node stdlib only, no network, no input files).
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const ENTRY =
  "GOLDEN CHILI-CRISP FRIED RICE (serves 2) — Rice: 3 cups cold day-old jasmine rice. Sauce: 1 tbsp soy, 1 tbsp kecap manis, 1 tsp oyster sauce, 1/2 tsp sesame oil, 1/4 tsp white pepper. Protein: 150g diced chicken thigh. Veg: 1/2 cup peas and carrots, 3 spring onions. Egg: 2, beaten. Aromatics: 4 garlic cloves, 1 tbsp ginger, 1 tbsp chili crisp. Method: heat 2 tbsp oil on HIGH 1 min; fry aromatics 20 sec; add chicken, sear 2 min, stir-fry 1 min; push aside, scramble eggs 30 sec; add rice, spread flat, rest 1 min to crisp; pour sauce around the hot wok edge so it caramelises, toss 2 min; fold in veg and onions, cook 1 min; top with fried shallots. Variations: (1) swap chicken for 150g smoked bacon plus 1 tsp gochujang; (2) veggie: 150g dry-pressed tofu plus 1 tbsp nutritional yeast. Tips: (1) cold day-old rice only, fresh rice clumps; (2) leave rice untouched to build a smoky crust, wok hei; (3) sauce on the hot wok edge, never on the rice, so grains stay separate and never soggy.";

const OUT = "/output/entry.txt";
const MAX_CHARS = 1000;

// Validate the spec constraints before writing anything.
if (ENTRY.length < 1 || ENTRY.length > MAX_CHARS) {
  throw new Error(
    `entry must be 1-${MAX_CHARS} characters, got ${ENTRY.length}`,
  );
}
if (ENTRY.trim().length === 0) {
  throw new Error("entry must not be only whitespace");
}
if (ENTRY.includes("\n") || ENTRY.includes("\r")) {
  throw new Error("entry must be a single line");
}

mkdirSync(dirname(OUT), { recursive: true });
writeFileSync(OUT, ENTRY, "utf8");
console.log(`wrote ${ENTRY.length} characters to ${OUT}`);
