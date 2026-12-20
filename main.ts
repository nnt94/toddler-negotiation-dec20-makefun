// Toddler's One-Line Negotiation — make.fun one-liner entry
// "The Fork Train Must Wave Bye-Bye".
// Motif scan of 2,000 field titles (live 10:07 VN 20/12/2026, field
// 2,721): the crowded clusters are broccoli/peas bite-for-bite deals
// (broccoli 131, peas 121 in titles), one more story for teddy/bear
// (story 176, teddy 48, bear 36), eyes practicing / ears still awake /
// slow blinking (eyes 50, ears 46, blinking 26), the moon still being
// up (moon 39), final-offer / lawyer / union framing (final 47,
// offer 46), and five-more-minutes / counting bargains. "Train"
// appears in zero of the 2,000 titles and "fork" in one.
// So this entry changes the comedy mechanism entirely: no bite maths,
// no story, no body-part loophole, no legal framing. The toddler
// concedes immediately — "Okay, I'll eat the carrots" — then attaches
// one solemn ceremonial condition that delays the first bite forever:
// the carrots must ride the fork train and wave bye-bye to the peas
// first. It is a real toddler negotiation move (accept, then add a
// ritual), the fork-as-train is how toddlers actually get fed, and
// "wave bye-bye" is pure toddler voice, all in one line under the
// 120-character gate.
// Revision pass (20/12/2026): weighed nine structurally different
// candidates (backwards pajamas restarting bedtime from breakfast,
// pillow that has not said sorry for being lumpy, shadow still
// standing, tucking the parent in first, blanket that only fits the
// awake me, face resting on the floor, lamp so the dark can find the
// bed, dinosaur-voice story with stomping from bed, toothbrush
// explaining where teeth go at night) and kept the fork train at
// 92/120 characters: it is the only one that is an actual negotiation
// (instant concession plus a delaying ritual) rather than a bedtime
// excuse, "train" is absent from all 2,000 scanned titles, and the
// bye-bye wave gives the carrots a farewell ceremony no bite-for-bite
// deal in the field has. No word was cut: "Okay" sells the fake
// surrender and "first" is the loophole that postpones dinner.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const line =
  "Okay, I'll eat the carrots, but first they ride the fork train and wave bye-bye to the peas.";

// Gate: a single line of at most 120 characters.
const LIMIT = 120;
if (line.includes("\n") || line.includes("\r")) {
  throw new Error("line must be a single line, no line breaks");
}
if (line.length < 1 || line.length > LIMIT) {
  throw new Error(`line is ${line.length} characters, gate allows 1-${LIMIT}`);
}

const out = process.env.ENTRY_OUT ?? "/output/entry.txt";
mkdirSync(dirname(out), { recursive: true });
writeFileSync(out, line + "\n", "utf8");
console.log(line);
console.log(`(${line.length}/${LIMIT} characters, 1 line -> ${out})`);
