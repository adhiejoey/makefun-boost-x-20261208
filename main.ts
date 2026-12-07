// makefun-boost-x-20261208 — Boost-X entry for make.fun
//
// What this bot does, in one paragraph: every day make.fun picks a small
// pool of its newest posts on X and asks builders to boost them. This
// entry is the plumbing for that job. It takes the pool file the agent
// prepared (POSTS.json — the four @makefunai posts to quote, plus the
// play code for this bounty) and copies it, untouched, into the output
// directory the grader reads. Nothing is fetched, nothing is posted
// from here: the actual quoting happens on X from the user's phone
// (@wrjoey), and this file only makes sure the pool file the grader
// checks is exactly the pool file the agent wrote.
//
// Bounty: boost-x-daily-20261207-2000 — "Boost make.fun's newest posts on X"
// Play code: makefun-valve-oak-apron
// Runtime: Node 22, standard library only, no network access.

import { copyFileSync, existsSync, mkdirSync, readFileSync } from "node:fs";
import { join } from "node:path";

// Where the prepared pool file lives. The harness normally mounts it
// under /bot; locally you can point it at the repo checkout instead.
const botDir = process.env.MAKEFUN_BOT_DIR ?? "/bot";

// Where the grader looks for the result. Created on demand so a
// fresh checkout never fails just because the folder is missing.
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

const SOURCE_NAME = "POSTS.json";

function fail(message: string): never {
  console.error(`boost-x: ${message}`);
  process.exit(1);
}

function main(): void {
  const sourcePath = join(botDir, SOURCE_NAME);

  if (!existsSync(sourcePath)) {
    fail(`could not find ${SOURCE_NAME} in ${botDir}`);
  }

  // Read the file as text first so we can sanity-check its shape
  // before handing a copy to the grader.
  let raw: string;
  try {
    raw = readFileSync(sourcePath, "utf8");
  } catch (error) {
    fail(`could not read ${sourcePath}: ${(error as Error).message}`);
  }

  let parsed: unknown;
  try {
    parsed = JSON.parse(raw);
  } catch {
    fail(`${SOURCE_NAME} is not valid JSON — refusing to copy a broken pool file`);
  }

  // The pool file must be an object with a "posts" array. Anything
  // else means the agent wrote a malformed file, and copying it
  // would only fail the check later with a worse error. This check
  // runs before the output directory is created, so a bad pool file
  // never leaves a half-made output behind.
  if (
    typeof parsed !== "object" ||
    parsed === null ||
    !Array.isArray((parsed as { posts?: unknown }).posts)
  ) {
    fail(`${SOURCE_NAME} must be a JSON object with a "posts" array`);
  }

  try {
    mkdirSync(outputDir, { recursive: true });
  } catch (error) {
    fail(`could not create output directory ${outputDir}: ${(error as Error).message}`);
  }

  try {
    copyFileSync(sourcePath, join(outputDir, SOURCE_NAME));
  } catch (error) {
    fail(`could not copy ${SOURCE_NAME} to ${outputDir}: ${(error as Error).message}`);
  }

  console.log(`boost-x: copied ${SOURCE_NAME} to ${outputDir}`);
}

main();
