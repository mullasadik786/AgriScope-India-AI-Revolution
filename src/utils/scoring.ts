import type { ProductOpportunity } from '../data/strategyData';

export interface OpportunityWeights {
  feasibility: number;
  marketPotential: number;
  affordability: number;
  socialImpact: number;
}

export interface RankedOpportunity extends ProductOpportunity {
  weightedScore: number;
  impactAvg: number;
  execAvg: number;
}

/**
 * Computes weighted scores and ranks product opportunities in descending order.
 * Handles zero or negative weights safely by falling back to equal weighting.
 */
export function rankOpportunities(
  opportunities: ProductOpportunity[],
  rawWeights: OpportunityWeights
): RankedOpportunity[] {
  const wf = Math.max(0, Number.isFinite(rawWeights.feasibility) ? rawWeights.feasibility : 0);
  const wm = Math.max(0, Number.isFinite(rawWeights.marketPotential) ? rawWeights.marketPotential : 0);
  const wa = Math.max(0, Number.isFinite(rawWeights.affordability) ? rawWeights.affordability : 0);
  const ws = Math.max(0, Number.isFinite(rawWeights.socialImpact) ? rawWeights.socialImpact : 0);

  const rawTotal = wf + wm + wa + ws;
  const weights =
    rawTotal > 0
      ? { feasibility: wf, marketPotential: wm, affordability: wa, socialImpact: ws, total: rawTotal }
      : { feasibility: 25, marketPotential: 25, affordability: 25, socialImpact: 25, total: 100 };

  return opportunities
    .map((op) => {
      const weightedScore =
        (op.scores.feasibility * weights.feasibility +
          op.scores.marketPotential * weights.marketPotential +
          op.scores.affordability * weights.affordability +
          op.scores.socialImpact * weights.socialImpact) /
        weights.total;

      return {
        ...op,
        weightedScore: Number(weightedScore.toFixed(4)),
        impactAvg: Number(((op.scores.marketPotential + op.scores.socialImpact) / 2).toFixed(2)),
        execAvg: Number(((op.scores.feasibility + op.scores.affordability) / 2).toFixed(2)),
      };
    })
    .sort((a, b) => b.weightedScore - a.weightedScore || a.name.localeCompare(b.name));
}
