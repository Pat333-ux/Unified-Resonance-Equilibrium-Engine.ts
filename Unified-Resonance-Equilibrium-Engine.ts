// Unified-Resonance-Equilibrium-Engine.ts
// Deterministic resonance + equilibrium engine for Beast System 3.0.
// Computes waveform propagation, stabilizes motifs, and enforces balance invariants.

import {
  UnifiedSystemRegistry,
  EngineDeclaration,
  PhaseId
} from "./Unified-System-Registry-Core";

export interface ResonanceState {
  motif: string;
  amplitude: number;
  frequency: number;
  stability: number;
}

export interface EquilibriumState {
  structuralBalance: number;
  invariantAlignment: boolean;
}

export class ResonanceEquilibriumEngine {
  private resonance: ResonanceState[] = [];
  private equilibrium: EquilibriumState = {
    structuralBalance: 1.0,
    invariantAlignment: true
  };

  constructor(private readonly registry: UnifiedSystemRegistry) {}

  propagate(motif: string, amplitude: number, frequency: number): ResonanceState {
    const stability = this.computeStability(amplitude, frequency);

    const state: ResonanceState = {
      motif,
      amplitude,
      frequency,
      stability
    };

    this.resonance.push(state);
    this.updateEquilibrium();
    return state;
  }

  private computeStability(amplitude: number, frequency: number): number {
    const base = 1.0;
    const damp = Math.max(0.1, 1 - amplitude * 0.05);
    const freqFactor = Math.max(0.1, 1 - frequency * 0.01);
    return base * damp * freqFactor;
  }

  private updateEquilibrium(): void {
    const avgStability =
      this.resonance.reduce((acc, r) => acc + r.stability, 0) /
      (this.resonance.length || 1);

    this.equilibrium.structuralBalance = avgStability;
    this.equilibrium.invariantAlignment = avgStability >= 0.5;
  }

  getResonance(): ReadonlyArray<ResonanceState> {
    return this.resonance;
  }

  getEquilibrium(): EquilibriumState {
    return this.equilibrium;
  }

  assertEquilibrium(): void {
    if (!this.equilibrium.invariantAlignment) {
      throw new Error(
        `Equilibrium violation: structural balance below threshold (${this.equilibrium.structuralBalance}).`
      );
    }
  }
}

// Example usage
export function createResonanceEquilibriumEngine(reg: UnifiedSystemRegistry) {
  return new ResonanceEquilibriumEngine(reg);
}
