import { existsSync, mkdirSync, readFileSync, renameSync, writeFileSync } from 'node:fs';
import { randomUUID } from 'node:crypto';
import path from 'node:path';
import { buildSeedSnapshot } from './seed';
import { isReadOnlyDemo } from './runtime';
import type { DatabaseSnapshot } from './types';

// The server-only override is used by isolated QA runs. It is never derived
// from request input, so clients cannot redirect persistence to an arbitrary path.
const configuredDataFile = process.env.MISI_GUARD_DATA_FILE;
const dataFile = configuredDataFile ? path.resolve(configuredDataFile) : path.join(process.cwd(), 'data', 'misi-guard.json');
const dataDirectory = path.dirname(dataFile);

function clone<T>(value: T): T {
  return JSON.parse(JSON.stringify(value)) as T;
}

export class ReadOnlyDemoError extends Error {
  readonly code = 'READ_ONLY_DEMO';

  constructor() {
    super('The public synthetic demo is read-only; persistence mutations are disabled.');
    this.name = 'ReadOnlyDemoError';
  }
}

function assertWritable(): void {
  if (isReadOnlyDemo()) throw new ReadOnlyDemoError();
}

export function saveSnapshot(snapshot: DatabaseSnapshot): DatabaseSnapshot {
  assertWritable();
  const normalized = { ...snapshot, auditEventCount: snapshot.auditEvents.length, auditHeadHash: snapshot.auditEvents.at(-1)?.currentHash ?? 'GENESIS' };
  mkdirSync(dataDirectory, { recursive: true, mode: 0o700 });
  const temporaryFile = `${dataFile}.${process.pid}.${randomUUID()}.tmp`;
  writeFileSync(temporaryFile, JSON.stringify(normalized, null, 2), { encoding: 'utf8', mode: 0o600 });
  renameSync(temporaryFile, dataFile);
  return clone(normalized);
}

export function getSnapshot(): DatabaseSnapshot {
  if (!existsSync(dataFile)) {
    // Vercel does not provide durable writable local storage, and the
    // synthetic JSON file is intentionally not required for the public demo.
    // Build the exact same deterministic seed in memory instead.
    if (isReadOnlyDemo()) return buildSeedSnapshot();
    return saveSnapshot(buildSeedSnapshot());
  }
  const parsed: unknown = JSON.parse(readFileSync(dataFile, 'utf8'));
  if (!parsed || typeof parsed !== 'object' || !Array.isArray((parsed as DatabaseSnapshot).assets) || !Array.isArray((parsed as DatabaseSnapshot).dependencies) || !Array.isArray((parsed as DatabaseSnapshot).auditEvents)) {
    throw new Error('MISI-GUARD data store is invalid');
  }
  const snapshot = parsed as DatabaseSnapshot;
  if (snapshot.auditEventCount === undefined || snapshot.auditHeadHash === undefined) {
    if (isReadOnlyDemo()) return snapshot;
    return saveSnapshot(snapshot);
  }
  return snapshot;
}

export function updateSnapshot(mutator: (snapshot: DatabaseSnapshot) => DatabaseSnapshot): DatabaseSnapshot {
  return saveSnapshot(mutator(getSnapshot()));
}

export function resetSnapshot(): DatabaseSnapshot {
  return saveSnapshot(buildSeedSnapshot());
}
