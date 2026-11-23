import { mkdirSync, writeFileSync } from "node:fs";

// One sentence, max 240 characters, aimed at a friend who has never coded:
// convince them to let an AI agent build their first app idea on make.fun.
const SENTENCE =
  "Just tell make.fun your app idea in plain words and an AI agent will build a first version for you — no code, no cost to try, and you get to steer it until it feels like yours.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", SENTENCE, "utf8");
