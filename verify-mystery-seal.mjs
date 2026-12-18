#!/usr/bin/env node
/**
 * Yumlis — Official Mystery Seal (Commit-Reveal SHA-256) Fair-Play Verifier
 * Zero external dependencies (Node.js 18+).
 *
 * Usage:
 *   node verify-mystery-seal.mjs <serverSeed> <requestSeed> [expectedCommitHash]
 */
import crypto from 'node:crypto';

export function computeCommitHash(serverSeed) {
  return crypto.createHash('sha256').update(String(serverSeed), 'utf8').digest('hex');
}

export class MysterySealStream {
  constructor(serverSeed, requestSeed) {
    this.counter = 0;
    this.seedMaterial = `${serverSeed}:${requestSeed}`;
  }

  nextUint32() {
    const digest = crypto
      .createHash('sha256')
      .update(`${this.seedMaterial}:${this.counter++}`, 'utf8')
      .digest();
    return digest.readUInt32BE(0);
  }

  /** Unbiased integer in [0, bound) via rejection sampling (0% modulo bias) */
  nextBounded(bound) {
    if (bound <= 1) return 0;
    const limit = Math.floor(0x1_0000_0000 / bound) * bound;
    while (true) {
      const val = this.nextUint32();
      if (val < limit) return val % bound;
    }
  }
}

const isCli = import.meta.url === `file://${process.argv[1]}`;
if (isCli) {
  const [, , serverSeed, requestSeed, expectedCommit] = process.argv;
  if (!serverSeed || !requestSeed) {
    console.log('Usage: node verify-mystery-seal.mjs <serverSeed> <requestSeed> [expectedCommitHash]');
    process.exit(1);
  }

  const actualCommit = computeCommitHash(serverSeed);
  console.log('🔮 Yumlis Mystery Seal (SHA-256) Verification');
  console.log('──────────────────────────────────────────────');
  console.log(`Server Seed     : ${serverSeed}`);
  console.log(`Request Seed    : ${requestSeed}`);
  console.log(`SHA-256 Commit  : ${actualCommit}`);

  if (expectedCommit) {
    const match = actualCommit.toLowerCase() === expectedCommit.trim().toLowerCase();
    console.log(`Seal Match      : ${match ? '✅ VERIFIED (Exact Match)' : '❌ MISMATCH'}`);
    if (!match) process.exit(2);
  }

  const stream = new MysterySealStream(serverSeed, requestSeed);
  console.log('\nDeterministic Unbiased Stream Preview (0% modulo bias):');
  for (let i = 0; i < 5; i++) {
    const permille = stream.nextBounded(1000);
    console.log(`  Step #${i} -> permille [0..999]: ${String(permille).padStart(3, '0')}`);
  }
}
