import { describe, expect, it } from 'vitest';
import { appendAuditEvent, verifyAuditChain } from '../audit';

describe('hash-linked audit chain', () => {
  it('creates and verifies a deterministic linked chain', () => {
    const first = appendAuditEvent([], { id: 'evt-1', actor: 'demo', action: 'CREATE', entityType: 'Asset', entityId: 'a-1', timestamp: '2026-11-15T00:00:00.000Z', details: { name: 'A' } });
    const second = appendAuditEvent([first], { id: 'evt-2', actor: 'demo', action: 'ASSESS', entityType: 'RiskAssessment', entityId: 'r-1', timestamp: '2026-11-15T00:01:00.000Z', details: { score: 80 } });
    expect(second.previousHash).toBe(first.currentHash);
    expect(verifyAuditChain([first, second])).toMatchObject({ valid: true, checked: 2 });
  });

  it('detects tampered, missing, and reordered events', () => {
    const first = appendAuditEvent([], { id: 'evt-1', actor: 'demo', action: 'CREATE', entityType: 'Asset', entityId: 'a-1', timestamp: '2026-11-15T00:00:00.000Z', details: { name: 'A' } });
    const second = appendAuditEvent([first], { id: 'evt-2', actor: 'demo', action: 'ASSESS', entityType: 'RiskAssessment', entityId: 'r-1', timestamp: '2026-11-15T00:01:00.000Z', details: { score: 80 } });
    expect(verifyAuditChain([{ ...first, details: { name: 'Tampered' } }, second]).valid).toBe(false);
    expect(verifyAuditChain([second]).valid).toBe(false);
    expect(verifyAuditChain([second, first]).valid).toBe(false);
  });

  it('detects truncation of the tail when an external head anchor is available', () => {
    const first = appendAuditEvent([], { id: 'evt-1', actor: 'demo', action: 'CREATE', entityType: 'Asset', entityId: 'a-1', timestamp: '2026-11-15T00:00:00.000Z', details: { name: 'A' } });
    const second = appendAuditEvent([first], { id: 'evt-2', actor: 'demo', action: 'ASSESS', entityType: 'RiskAssessment', entityId: 'r-1', timestamp: '2026-11-15T00:01:00.000Z', details: { score: 80 } });
    expect(verifyAuditChain([first], { expectedCount: 2, expectedHeadHash: second.currentHash }).valid).toBe(false);
  });
});
