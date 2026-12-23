import { NextResponse } from 'next/server';
import type { Score } from './types';

export const jsonError = (message: string, status = 400) => NextResponse.json({ error: message }, { status });

export const ASSET_TYPES = ['Server', 'Network Device', 'Endpoint', 'Database', 'Application', 'Identity Service', 'Storage', 'Security Infrastructure', 'Other'] as const;

export async function readJsonObject(request: Request): Promise<Record<string, unknown> | null> {
  try {
    const body: unknown = await request.json();
    return body && typeof body === 'object' && !Array.isArray(body) ? body as Record<string, unknown> : null;
  } catch {
    return null;
  }
}

export function scoreValue(value: unknown): Score | null {
  const numberValue = typeof value === 'number' ? value : Number(value);
  return Number.isInteger(numberValue) && numberValue >= 1 && numberValue <= 5 ? numberValue as Score : null;
}

export function textValue(value: unknown, fallback = ''): string {
  return typeof value === 'string' ? value.trim() : fallback;
}

export function boundedText(value: unknown, fallback = '', maxLength = 500): string {
  return textValue(value, fallback).slice(0, maxLength);
}

export function durationValue(value: unknown, fallback = 4): number | null {
  if (value === undefined) return fallback;
  const parsed = Number(value);
  return Number.isFinite(parsed) && parsed >= 0 && parsed <= 168 ? parsed : null;
}
