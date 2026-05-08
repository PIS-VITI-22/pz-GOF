// Singleton — гарантує єдиний екземпляр менеджера гаражу
export class GarageManager {
  private static instance: GarageManager;
  private vehicles: string[] = [];

  private constructor() {}

  static getInstance(): GarageManager {
    if (!GarageManager.instance) {
      GarageManager.instance = new GarageManager();
    }
    return GarageManager.instance;
  }

  addVehicle(name: string): void {
    this.vehicles.push(name);
    console.log(`[Гараж] Додано: ${name}`);
  }

  listVehicles(): void {
    console.log(`[Гараж] Всі авто: ${this.vehicles.join(', ')}`);
  }

  getCount(): number {
    return this.vehicles.length;
  }
}
