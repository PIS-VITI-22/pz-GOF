import { IDriveStrategy } from './IDriveStrategy';

export class HighwayDriveStrategy implements IDriveStrategy {
  drive(destination: string): void {
    console.log(`[Highway Drive] Driving to ${destination} via highway. Speed: 120 km/h`);
  }
}
