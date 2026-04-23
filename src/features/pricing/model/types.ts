export type PricingWarning = "none" | "low_margin" | "negative_profit";

export type PricingState = {
  materials: number;
  labor: number;
  discount: number;
  locked: boolean;
  warning: PricingWarning;
};

export function calcTotal(state: PricingState): number {
  return state.materials + state.labor - state.discount;
}