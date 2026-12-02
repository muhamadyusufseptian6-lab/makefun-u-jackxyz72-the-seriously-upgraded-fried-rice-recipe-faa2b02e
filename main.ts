// The Seriously Upgraded Fried Rice Recipe
// Writes the recipe text to /output/entry.txt (via MAKEFUN_OUTPUT_DIR).
// Node 22, stdlib only, deterministic: same bytes on every run.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const RECIPE = `Wok-Hei Garlic-Butter Fried Rice
Cold rice in soy-butter caramel, topped with lacy egg. Serves 2, 15 min.
Sauce: 1 tbsp light soy, 1 tsp dark soy, 1 tsp oyster sauce, 1 tsp sesame oil, 1/2 tsp sugar.
400g day-old rice; 2 eggs; 100g chicken thigh, diced; 60g peas; 3 spring onions; 4 garlic cloves; 2 tbsp oil; 15g butter.
1. Heat wok on high 2 min till smoking; fry 1 beaten egg in 1 tbsp oil 30 sec into a lacy sheet.
2. Melt butter; fry garlic 30 sec till golden.
3. Add chicken; fry 3 min on high till browned.
4. Add rice, press flat, leave 1 min untouched until the bottom chars and smells smoky; toss.
5. Pour sauce around the wok edge; toss 2 min until every grain shines.
6. Stir in peas and onions 1 min; top with egg lace.
Variations: 120g prawns for the chicken; 1 tsp chilli crisp at step 5.
Tips: (1) Rice must be day-old and cold; warm rice clumps. (2) Never stir in step 4; the untouched minute is the smokiness. (3) Sauce round the hot wok edge caramelises; on rice it just soaks.
`;

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "out";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), RECIPE, "utf8");
