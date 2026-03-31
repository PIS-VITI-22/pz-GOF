import { Strategy } from './Strategy';
export class ConcreteStrategyDesc implements Strategy {
  doAlgorithm(data: number[]): number[] {
    return data.slice().sort((a, b) => b - a);
  }
}