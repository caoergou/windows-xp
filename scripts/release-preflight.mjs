#!/usr/bin/env node
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const REPO = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const readJson = relative => JSON.parse(fs.readFileSync(path.join(REPO, relative), 'utf8'));
const engine = readJson('package.json');
const tools = readJson('tools/scenario-tools/package.json');
const lock = readJson('package-lock.json');
const changelog = fs.readFileSync(path.join(REPO, 'CHANGELOG.md'), 'utf8');
const requestedTag =
  process.argv.find(argument => argument.startsWith('--tag='))?.slice('--tag='.length) ??
  process.env.GITHUB_REF_NAME;

const errors = [];
const requireEqual = (actual, expected, label) => {
  if (actual !== expected) errors.push(`${label}: expected ${expected}, got ${actual}`);
};

requireEqual(lock.version, engine.version, 'package-lock root version');
requireEqual(lock.packages[''].version, engine.version, 'package-lock package version');
requireEqual(
  lock.packages['tools/scenario-tools'].version,
  tools.version,
  'package-lock scenario-tools version'
);
requireEqual(
  lock.packages['tools/scenario-tools'].peerDependencies['@caoergou/windows-xp'],
  tools.peerDependencies['@caoergou/windows-xp'],
  'package-lock scenario-tools peer range'
);

// A caret range already admits later patches, so an engine-only patch release
// must not force a scenario-tools release.
const caretCovers = (range, version) => {
  const parse = value => /^(\d+)\.(\d+)\.(\d+)$/.exec(value)?.slice(1).map(Number);
  const min = range?.startsWith('^') ? parse(range.slice(1)) : undefined;
  const got = parse(version);
  if (!min || !got) return false;
  // The leftmost non-zero component is the one a caret range pins.
  const pinned = min[0] > 0 ? 1 : min[1] > 0 ? 2 : 3;
  if (min.slice(0, pinned).some((part, i) => part !== got[i])) return false;
  const diff = got.map((part, i) => part - min[i]).find(delta => delta !== 0) ?? 0;
  return diff >= 0;
};
const enginePeerRange = tools.peerDependencies['@caoergou/windows-xp'];
if (!caretCovers(enginePeerRange, engine.version)) {
  errors.push(
    `scenario-tools engine peer range: ${enginePeerRange} does not cover ${engine.version}`
  );
}
if (!changelog.includes(`## [${engine.version}] - `)) {
  errors.push(`CHANGELOG.md has no dated ${engine.version} release section`);
}
if (requestedTag) requireEqual(requestedTag, `v${engine.version}`, 'release tag');

if (errors.length > 0) {
  errors.forEach(error => console.error(`✗ ${error}`));
  process.exit(1);
}

console.log(
  `✓ release metadata is consistent: ${engine.name}@${engine.version}, ${tools.name}@${tools.version}`
);
