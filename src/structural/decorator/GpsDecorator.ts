import { ICar } from './ICar';

export class GpsDecorator implements ICar {
  constructor(private car: ICar) {}

  getDescription(): string {
    return this.car.getDescription() + ' + GPS';
  }

  getPrice(): number {
    return this.car.getPrice() + 500;
  }
}
