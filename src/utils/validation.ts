export const ALLOWED_IRYS_CRITERIA = [
  'researchQuality',
  'accuracy',
  'depth',
  'sourceTransparency',
  'marketInsight',
  'creativity',
  'easeOfUse',
  'speed',
  'practicalRecs',
] as const;

export type IrysCriteriaKey = (typeof ALLOWED_IRYS_CRITERIA)[number];
export type IrysScoreMap = Record<IrysCriteriaKey, number | null>;

export const EMPTY_IRYS_SCORES: IrysScoreMap = {
  researchQuality: null,
  accuracy: null,
  depth: null,
  sourceTransparency: null,
  marketInsight: null,
  creativity: null,
  easeOfUse: null,
  speed: null,
  practicalRecs: null,
};

/**
 * Validates that a dynamic URL uses only http: or https: schemes,
 * blocking javascript:, data:, vbscript:, or malformed strings.
 */
export function isSafeHttpUrl(rawUrl: string): boolean {
  if (typeof rawUrl !== 'string') return false;
  const trimmed = rawUrl.trim();
  if (!trimmed) return false;
  try {
    const parsed = new URL(trimmed);
    return parsed.protocol === 'https:' || parsed.protocol === 'http:';
  } catch {
    return false;
  }
}

/**
 * Returns a safe href string or '#' if validation fails.
 */
export function sanitizeExternalUrl(rawUrl: string): string {
  return isSafeHttpUrl(rawUrl) ? rawUrl.trim() : '#';
}

/**
 * Clamps and validates a numeric AI platform score (1..10).
 * Returns null for empty, non-finite, or non-numeric inputs.
 */
export function sanitizeIrysScore(value: unknown): number | null {
  if (value === null || value === undefined || value === '') return null;
  const num = typeof value === 'number' ? value : typeof value === 'string' ? Number(value) : NaN;
  if (!Number.isFinite(num)) return null;
  const clamped = Math.round(Math.min(10, Math.max(1, num)));
  return clamped;
}

/**
 * Safely parses stored localStorage JSON into a strictly allowlisted IrysScoreMap.
 * Prevents prototype pollution, arbitrary keys, arrays, or NaN values from entering app state.
 */
export function parseStoredIrysScores(rawJson: string | null): IrysScoreMap {
  const clean: IrysScoreMap = { ...EMPTY_IRYS_SCORES };
  if (!rawJson || typeof rawJson !== 'string') return clean;

  try {
    const parsed: unknown = JSON.parse(rawJson);
    if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) {
      return clean;
    }

    const record = parsed as Record<string, unknown>;
    for (const key of ALLOWED_IRYS_CRITERIA) {
      if (Object.prototype.hasOwnProperty.call(record, key)) {
        clean[key] = sanitizeIrysScore(record[key]);
      }
    }
    return clean;
  } catch {
    return clean;
  }
}

/**
 * Computes mean score across populated 1–10 ratings, returning null if empty.
 */
export function computeMeanScore(criteria: Record<IrysCriteriaKey, number | null>): number | null {
  const values: number[] = [];
  for (const key of ALLOWED_IRYS_CRITERIA) {
    const score = criteria[key];
    if (typeof score === 'number' && Number.isFinite(score) && score >= 1 && score <= 10) {
      values.push(score);
    }
  }
  if (values.length === 0) return null;
  return values.reduce((sum, n) => sum + n, 0) / values.length;
}
