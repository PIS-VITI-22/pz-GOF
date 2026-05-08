import { INavigator } from './INavigator';
import { OldGPS } from './OldGPS';

// Adapter — адаптує OldGPS до нового інтерфейсу INavigator
export class GPSAdapter implements INavigator {
  private oldGPS: OldGPS;

  constructor() {
    this.oldGPS = new OldGPS();
  }

  getRoute(from: string, to: string): string {
    return this.oldGPS.buildPath(from, to);
  }
}
