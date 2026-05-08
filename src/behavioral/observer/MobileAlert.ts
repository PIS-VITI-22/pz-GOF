import { IObserver } from './IObserver';

export class MobileAlert implements IObserver {
  update(fuelLevel: number): void {
    if (fuelLevel < 20) {
      console.log(`[Телефон] ⚠ Мало пального! Залишилось: ${fuelLevel}%`);
    }
  }
}
