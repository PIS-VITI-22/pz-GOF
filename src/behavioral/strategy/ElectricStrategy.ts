import { IFuelStrategy } from './IFuelStrategy';

export class ElectricStrategy implements IFuelStrategy {
  calculateCost(km: number): number {
    // 15кВт/100км, 0.07$/кВт
    return (km / 100) * 15 * 0.07;
  }
}
