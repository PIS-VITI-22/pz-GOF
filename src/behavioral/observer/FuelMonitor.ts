import { IObserver } from './IObserver';

// Observable — сповіщає підписників при зміні рівня пального
export class FuelMonitor {
  private observers: IObserver[] = [];
  private fuelLevel: number = 100;

  subscribe(observer: IObserver): void {
    this.observers.push(observer);
  }

  setFuelLevel(level: number): void {
    this.fuelLevel = level;
    this.notify();
  }

  private notify(): void {
    for (const obs of this.observers) {
      obs.update(this.fuelLevel);
    }
  }
}
