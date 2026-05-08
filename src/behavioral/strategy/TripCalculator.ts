import { IFuelStrategy } from './IFuelStrategy';

// Strategy — TripCalculator може використовувати будь-яку стратегію
export class TripCalculator {
  private strategy: IFuelStrategy;

  constructor(strategy: IFuelStrategy) {
    this.strategy = strategy;
  }

  setStrategy(strategy: IFuelStrategy): void {
    this.strategy = strategy;
  }

  getCost(km: number): number {
    return this.strategy.calculateCost(km);
  }
}
