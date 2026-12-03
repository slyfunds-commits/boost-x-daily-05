// Boost X Daily 20261203-0800 — the program is only a courier.
//
// The entry is up to four posts of ours on X. Each one quotes, or replies
// directly to, a different post from @makefunai's pool for this edition.
// The pool starts at the floor post 2127714998575321542 (the Daymaker
// post), and every post @makefunai makes while entries are open joins it.
// Each of our posts carries make.fun in its own words plus our play code
// makefun-teal-banister-alley, and slyy likes each pool post he answers
// before we submit. The score is likes + 2 x reposts + 2 x quotes per
// post at the deadline reading.
//
// This program does none of that. It only carries POSTS.json — the list
// of our posts' addresses — from the repository into the output directory
// so the house can read it. A plain copy: no network, no clock, no
// randomness, nothing deleted. Two runs write the same bytes and exit 0,
// and the output keeps the name POSTS.json.
//
// POSTS.json starts as {"posts":[]}. The addresses go in later, once slyy
// has posted each one and the parent has verified it live; this program
// never invents an address.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const botDir = process.env.MAKEFUN_BOT_DIR ?? "/bot";
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

mkdirSync(outDir, { recursive: true });
const posts = readFileSync(join(botDir, "POSTS.json"));
writeFileSync(join(outDir, "POSTS.json"), posts);
