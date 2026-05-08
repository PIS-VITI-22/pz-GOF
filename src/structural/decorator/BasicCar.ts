import { ICar } from './ICar';

export class BasicCar implements ICar {
  getDescription(): string {
    return 'Basic car';
  }

  getPrice(): number {
    return 10000;
  }
}
