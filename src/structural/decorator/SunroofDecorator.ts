import { ICar } from './ICar';

export class SunroofDecorator implements ICar {
  constructor(private car: ICar) {}

  getDescription(): string {
    return this.car.getDescription() + ' + Sunroof';
  }

  getPrice(): number {
    return this.car.getPrice() + 1200;
  }
}
