export interface IFuelStrategy {
  calculateCost(km: number): number;
}
