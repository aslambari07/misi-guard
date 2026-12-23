import { createHash } from 'node:crypto';
import type { AuditEvent } from './types';

export interface AuditEventInput {
  id: string;
  actor: string;
  action: string;
  entityType: string;
  entityId: string;
  timestamp: string;
  details: Record<string, unknown>;
}

function canonicalize(value: unknown): unknown {
  if (Array.isArray(value)) return value.map(canonicalize);
  if (value && typeof value === 'object') {
    return Object.fromEntries(Object.entries(value).sort(([a], [b]) => a.localeCompare(b)).map(([key, item]) => [key, canonicalize(item)]));
  }
  return value;
}

function hashEvent(input: AuditEventInput, previousHash: string): string {
  const canonical = JSON.stringify(canonicalize({ ...input, previousHash }));
  return createHash('sha256').update(canonical).digest('hex');
}

export function appendAuditEvent(events: AuditEvent[], input: AuditEventInput): AuditEvent {
  const previousHash = events.at(-1)?.currentHash ?? 'GENESIS';
  return { ...input, previousHash, currentHash: hashEvent(input, previousHash) };
}

export function verifyAuditChain(events: AuditEvent[], anchor?: { expectedCount?: number; expectedHeadHash?: string }): { valid: boolean; checked: number; error?: string } {
  if (anchor?.expectedCount !== undefined && events.length !== anchor.expectedCount) {
    return { valid: false, checked: events.length, error: `Event count mismatch: expected ${anchor.expectedCount}, received ${events.length}` };
  }
  let expectedPrevious = 'GENESIS';
  for (let index = 0; index < events.length; index += 1) {
    const event = events[index];
    if (event.previousHash !== expectedPrevious) return { valid: false, checked: index, error: `Link mismatch at ${event.id}` };
    const { currentHash, previousHash, ...input } = event;
    const expectedHash = hashEvent(input, previousHash);
    if (currentHash !== expectedHash) return { valid: false, checked: index, error: `Hash mismatch at ${event.id}` };
    expectedPrevious = currentHash;
  }
  if (anchor?.expectedHeadHash !== undefined && expectedPrevious !== anchor.expectedHeadHash) {
    return { valid: false, checked: events.length, error: 'Audit head hash mismatch' };
  }
  return { valid: true, checked: events.length };
}
