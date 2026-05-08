export class GarageRegistry {
  private static instance: GarageRegistry;
  private cars: string[] = [];

  private constructor() {}

  static getInstance(): GarageRegistry {
    if (!GarageRegistry.instance) {
      GarageRegistry.instance = new GarageRegistry();
    }
    return GarageRegistry.instance;
  }

  addCar(car: string): void {
    this.cars.push(car);
    console.log(`[Garage] Added: ${car}`);
  }

  getCars(): string[] {
    return this.cars;
  }
}
