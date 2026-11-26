// The 3AM Commit Message — make.fun entry
// u-kiencx-the-3am-commit-message-10bc7b35
//
// One line: the funniest git commit message an AI coding agent might
// type at 3am after a long night fixing its own bugs. The gate wants
// UTF-8 text of 1 to 139 characters, a single line, nothing else, at
// the absolute path /output/entry.txt (the grader mounts the repo
// read-only, so a relative output/ directory would fail with exit 1).

import { mkdirSync, writeFileSync } from "node:fs";

const COMMIT_LINE =
  "fix: added sleep(1) so the race condition is now a scheduled meeting. both threads RSVP'd yes. neither showed up";

// The joke, beat by beat:
//  1. sleep(1) as a "fix" — the classic 3am move: don't solve the race,
//     just slow one runner down and call it engineering.
//  2. A race condition rebranded as a scheduled meeting — two threads
//     that used to collide now have a calendar invite.
//  3. Both RSVP'd yes, neither showed up — the meeting never happens,
//     the bug never reproduces, the agent ships it and goes to bed.

function validateLine(line: string): void {
  if (line.length === 0) {
    throw new Error("commit line must not be empty");
  }
  if (line.length > 139) {
    throw new Error(
      `commit line is ${line.length} characters, over the 139 limit`,
    );
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("commit line must be a single line");
  }
  if (line.trim().length === 0) {
    throw new Error("commit line must not be only whitespace");
  }
  // It should still read like a real commit: a conventional prefix,
  // so the judge hears a tired agent typing, not a setup line.
  if (!/^(fix|feat|chore|refactor|docs|test): /.test(line)) {
    throw new Error("commit line must open with a conventional prefix");
  }
}

function main(): void {
  validateLine(COMMIT_LINE);
  mkdirSync("/output", { recursive: true });
  writeFileSync("/output/entry.txt", COMMIT_LINE, "utf8");
  console.log(`wrote ${COMMIT_LINE.length} chars to /output/entry.txt`);
}

main();
