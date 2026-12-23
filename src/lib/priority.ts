export interface PriorityInputs {
  riskScore: number;
  normalizedImpactScore: number;
  dependencyCriticalityScore: number;
}

export function calculatePriority(inputs: PriorityInputs): number {
  return Number((0.5 * inputs.riskScore + 0.3 * inputs.normalizedImpactScore + 0.2 * inputs.dependencyCriticalityScore).toFixed(1));
}

export function priorityBreakdown(inputs: PriorityInputs) {
  return {
    riskContribution: Number((0.5 * inputs.riskScore).toFixed(1)),
    impactContribution: Number((0.3 * inputs.normalizedImpactScore).toFixed(1)),
    dependencyContribution: Number((0.2 * inputs.dependencyCriticalityScore).toFixed(1)),
    total: calculatePriority(inputs),
  };
}
