import { Vehicle } from './Vehicle';

// Builder — дозволяє покроково збирати складний об'єкт
export class VehicleBuilder {
  private vehicle: Vehicle;

  constructor() {
    this.vehicle = new Vehicle();
  }

  setBrand(brand: string): VehicleBuilder {
    this.vehicle.brand = brand;
    return this;
  }

  setEngine(engine: string): VehicleBuilder {
    this.vehicle.engine = engine;
    return this;
  }

  setColor(color: string): VehicleBuilder {
    this.vehicle.color = color;
    return this;
  }

  setSeats(seats: number): VehicleBuilder {
    this.vehicle.seats = seats;
    return this;
  }

  addGPS(): VehicleBuilder {
    this.vehicle.hasGPS = true;
    return this;
  }

  build(): Vehicle {
    return this.vehicle;
  }
}
