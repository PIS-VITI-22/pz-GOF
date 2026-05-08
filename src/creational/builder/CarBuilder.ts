import { Car } from './Car';

export class CarBuilder {
  private car: Car;

  constructor() {
    this.car = new Car();
  }

  setBrand(brand: string): this {
    this.car.brand = brand;
    return this;
  }

  setModel(model: string): this {
    this.car.model = model;
    return this;
  }

  setColor(color: string): this {
    this.car.color = color;
    return this;
  }

  setEngine(engine: string): this {
    this.car.engine = engine;
    return this;
  }

  setSeats(seats: number): this {
    this.car.seats = seats;
    return this;
  }

  build(): Car {
    return this.car;
  }
}
