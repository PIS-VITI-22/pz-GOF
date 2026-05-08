import { IObserver } from './IObserver';

export class DashboardDisplay implements IObserver {
  update(fuelLevel: number): void {
    console.log(`[Панель] Рівень пального: ${fuelLevel}%`);
  }
}
