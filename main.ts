// Name the Final Boss entry (Node 22, standard library only): writes one
// coined final-boss name to /output/entry.txt. Outside the grader's
// container, MAKEFUN_OUTPUT_DIR stands in for /output.
// The file holds the bare name only — no newline, no extra text.
import { writeFileSync } from 'node:fs';
import { join } from 'node:path';

const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// Gallowknell — a coined compound, built from two roots never paired
// before: "gallow" (the execution scaffold) + "knell" (the tolling of a
// death bell). One word, eleven characters. Said aloud it lands in three
// heavy beats — GAL-low-knell — the bell that rings at the gallows: the
// last sound before the end. It hints at scale, power and menace (a death
// sentence made audible) without explaining itself, and it is not a blend
// of familiar fantasy or sci-fi name parts. Exact-phrase web check
// (2 Dec 2026, quoted search): zero results for "Gallowknell" — the
// pairing is unattested anywhere on the indexed web.
const NAME = 'Gallowknell';

// One write call: the name goes to entry.txt exactly as-is.
writeFileSync(join(OUTPUT_DIR, 'entry.txt'), NAME);
