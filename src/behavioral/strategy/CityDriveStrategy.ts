import { IDriveStrategy } from './IDriveStrategy';

export class CityDriveStrategy implements IDriveStrategy {
  drive(destination: string): void {
    console.log(`[City Drive] Driving to ${destination} via city roads. Speed: 60 km/h`);
  }
}
