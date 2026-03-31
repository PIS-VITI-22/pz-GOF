import { Product } from './product';

export interface Builder {
  reset(): void;
  producePartA(): void;
  producePartB(): void;
  producePartC(): void;
  producePartD(): void;
  producePartF(): void;
  getProduct(): Product;
}