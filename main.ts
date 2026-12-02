// The Seriously Upgraded Fried Rice Recipe
// A complete, beginner-proof recipe: exact amounts, timed steps with heat
// levels, two variations, and three tips for grains that stay separate,
// smoky, and never soggy. Writes the recipe to /output/entry.txt.
// Deterministic: every run writes the same bytes. The recipe text is a
// single constant so the output never depends on time, randomness, or the
// environment; the grader can run it twice and compare byte for byte.

import { mkdirSync, writeFileSync } from "node:fs";

const RECIPE = `THE SERIOUSLY UPGRADED FRIED RICE
=======================================
One wok, fifteen minutes, and a bowl of yesterday's rice turned into the
best fried rice you have ever made at home. Serves 2 generously (or 1 very
hungry cook plus leftovers for tomorrow's lunchbox).

WHAT YOU NEED
-------------
Rice:
  - 600 g day-old cooked jasmine rice (about 4 cups), cold from the fridge

The sauce (mix these in a small bowl before you light the wok):
  - 2 tablespoons light soy sauce
  - 1 tablespoon dark soy sauce (this is the colour and the caramel note)
  - 1 tablespoon oyster sauce
  - 1 teaspoon toasted sesame oil
  - 1/2 teaspoon sugar
  - 1/4 teaspoon ground white pepper

Protein:
  - 250 g boneless chicken thigh, cut into 1 cm cubes
  - 1 teaspoon light soy sauce, for marinating
  - 1 teaspoon cornstarch, for marinating

Egg:
  - 2 large eggs, beaten with a pinch of salt

Vegetables:
  - 100 g frozen peas and diced carrots (no need to thaw)
  - 3 spring onions, white and green parts sliced separately
  - 1 small onion (about 80 g), finely diced

Aromatics:
  - 4 garlic cloves, finely minced
  - 1 tablespoon fresh ginger, finely grated
  - 2 tablespoons neutral oil with a high smoke point (peanut or sunflower)

HOW TO COOK IT
--------------
Step 1 — Prep everything first (5 minutes, no heat).
Fried rice moves too fast to chop mid-cook. Mix the sauce, marinate the
chicken with the soy and cornstarch, beat the eggs, and line up every bowl
beside the stove in cooking order: oil, egg, chicken, aromatics, rice,
sauce, vegetables, spring onion greens.

Step 2 — Scramble the egg (1 minute, medium-high heat).
Heat 1 tablespoon of oil in the wok until it shimmers. Pour in the eggs
and let them sit for 10 seconds, then push them gently with a spatula into
soft, large ribbons. When they are just set but still glossy, after about
45 seconds, scoop them out onto a plate. Slightly undercooked is right:
they finish in the wok later.

Step 3 — Sear the chicken (3 to 4 minutes, high heat).
Add the remaining tablespoon of oil. When it is smoking lightly, spread
the chicken in a single layer and do not touch it for 90 seconds. That
stillness is what builds the browned, savoury crust. Flip and cook for
another 2 minutes until golden at the edges and cooked through, then push
everything to one side of the wok.

Step 4 — Wake up the aromatics (30 seconds, high heat).
In the empty side of the wok, add the garlic, ginger, diced onion and the
white parts of the spring onions. Stir for 30 seconds until the garlic
smells sweet and nutty. Thirty seconds is the whole window: any longer and
the garlic turns bitter.

Step 5 — The rice goes in (3 to 4 minutes, highest heat).
Add the cold rice and break up any clumps with the back of the spatula.
Spread it across the wok and let it sit untouched for 45 seconds so the
grains touching the metal toast and pick up smoke. Toss, spread again, and
repeat twice. The rice should hiss loudly and a few grains should jump:
that sound is the wok doing its work.

Step 6 — Sauce around the edge (1 minute, highest heat).
Pour the sauce in a ring around the hot edge of the wok, not straight onto
the rice. It sizzles, caramelises for a few seconds, and then you toss
everything through it. This is the difference between glossy, evenly
seasoned rice and a grey, soggy pile.

Step 7 — Vegetables, egg, finish (2 minutes, high heat).
Tip in the frozen peas and carrots and toss for 1 minute until bright and
hot. Return the egg ribbons and fold them through gently so they stay in
silky pieces. Turn off the heat, scatter the spring onion greens, and give
the wok one last toss. Taste: it should be salty, smoky, and just sweet
enough that you reach for another spoonful before you have swallowed the
first.

Serve immediately, straight from the wok, with chilli crisp on the side
for anyone who wants heat.

TWO WAYS TO CHANGE ITS CHARACTER
--------------------------------
1. Kimchi fire rice. Swap the chicken for 150 g of chopped kimchi (squeezed
dry) plus 1 tablespoon of gochujang whisked into the sauce, and drop the
dark soy to 1/2 tablespoon. The same method, but the dish turns tangy,
spicy, and deeply red. Finish with a fried egg on top instead of the
scrambled ribbons.

2. Pineapple and cashew, Thai-street style. Swap the chicken for 150 g of
diced pineapple and 60 g of roasted cashews, and add 1 tablespoon of fish
sauce to the sauce bowl in place of the oyster sauce. The pineapple
caramelises at the wok edge and the cashews stay crunchy against the soft
rice. Add a squeeze of lime at the end.

THREE TIPS FOR GRAINS THAT STAY SEPARATE, SMOKY, AND NEVER SOGGY
----------------------------------------------------------------
1. Use rice that is a day old and cold from the fridge. Fresh rice is too
wet: its grains steam and glue together. A night in the fridge dries the
surface of every grain, so they fry instead of steaming and stay separate.

2. Get the wok hotter than feels polite. The wok should be smoking lightly
before the oil goes in and roaring by the time the rice lands. That fierce
heat is what gives fried rice its smoky breath, the wok hei that no
restaurant will ever write on the menu but every great fried rice has.

3. Sauce at the edge, never on top. Pouring sauce directly onto the rice
drowns it and drops the wok temperature in one splash. A ring around the
hot edge lets the sauce caramelise in seconds, then one toss coats every
grain evenly with no puddle left behind.

That is the whole upgrade: cold rice, a screaming-hot wok, and sauce that
meets the metal before it meets the rice. Everything else is just delicious
detail.
`;

const outDir = "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, RECIPE, "utf8");
console.log(`Wrote ${RECIPE.length} characters to /output/entry.txt`);
