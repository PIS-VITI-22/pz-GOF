import { IFuelStrategy } from './IFuelStrategy';

export class PetrolStrategy implements IFuelStrategy {
  calculateCost(km: number): number {
    // 8л/100км, 1.5$/л
    return (km / 100) * 8 * 1.5;
  }
}
