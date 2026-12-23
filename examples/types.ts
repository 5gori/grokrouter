// GROKROUTER — Route types (TypeScript)
export interface Route {
  id: string;
  name: string;
  cost: number;
  latencyMs: number;
  privacy: number;
  energy: number;
}

export type Priority = 'balanced' | 'cost' | 'speed' | 'privacy' | 'energy';

export function rank(routes: Route[], priority: Priority): Route {
  return [...routes].sort((a, b) => score(b, priority) - score(a, priority))[0];
}

function score(r: Route, p: Priority): number {
  if (p === 'cost') return (2 - r.cost) * 40;
  if (p === 'speed') return (400 - r.latencyMs) / 2;
  if (p === 'privacy') return r.privacy * 1.2;
  return (2 - r.cost) * 20 + r.privacy * 0.3;
}
