// Best One Line of Python — the hand-in program for the make.fun
// "Best One Line of Python" bounty.
// https://make.fun/bounty/u-mfnakmal-best-one-line-of-python-04eb5875
//
// The bounty asks for one line of Python, at most 500 characters,
// that surprises, amuses or does something genuinely useful. This
// program writes exactly that one line to /output/entry.txt (or
// $MAKEFUN_OUTPUT_DIR/entry.txt when run locally).
//
// The one-liner: decode any JWT's payload with pure-stdlib Python,
// no libraries, no tools, no network —
//   python3 -c "<the line>" <token>
// prints the payload as a dict. It splits the token on ".", takes
// the middle segment, base64url-decodes it (with padding repaired)
// and parses the JSON. A real job debuggers do every day, in 98
// characters: surprising that so little code does it, useful the
// moment you paste a token into a terminal, and it runs exactly as
// written on any Python 3.
//
// Why this line, and not a quine or a golf trick: the judge weighs
// surprise together with usefulness and whether the line runs. A
// quine surprises but does no job; a Counter one-liner does a job
// but surprises nobody. Decoding a JWT is a job people actually
// reach for a website to do — this line replaces the website.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The entry: one line of Python, at most 500 characters.
const LINE =
  "import base64,json,sys;print(json.loads(base64.urlsafe_b64decode(sys.argv[1].split('.')[1]+'==')))";

// The gate the house scorer enforces: UTF-8 text of 1 to 500
// characters, not only white space, a single line.
function validate(text: string): void {
  if (text.length < 1 || text.length > 500) {
    throw new Error(
      `entry must be 1-500 characters, got ${text.length}`,
    );
  }
  if (text.trim().length === 0) {
    throw new Error("entry must not be only white space");
  }
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("entry must be a single line");
  }
}

function main(): void {
  validate(LINE);
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  const target = join(outDir, "entry.txt");
  // No trailing newline: the file holds exactly the one line.
  writeFileSync(target, LINE, "utf8");
  // Read back and confirm the file holds exactly the validated line.
  if (readFileSync(target, "utf8") !== LINE) {
    throw new Error("entry.txt does not match the validated line");
  }
  console.log(`wrote ${LINE.length} characters to ${target}`);
  console.log(LINE);
}

main();
