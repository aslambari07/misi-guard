import { NextResponse } from 'next/server';
import { verifyAuditChain } from '@/lib/audit';
import { getSnapshot } from '@/lib/store';

export async function GET() {
  const snapshot = getSnapshot();
  return NextResponse.json({ events: snapshot.auditEvents.slice().reverse(), verification: verifyAuditChain(snapshot.auditEvents, { expectedCount: snapshot.auditEventCount, expectedHeadHash: snapshot.auditHeadHash }) });
}
