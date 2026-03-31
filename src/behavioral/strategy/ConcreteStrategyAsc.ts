import { Strategy } from './Strategy';
export class ConcreteStrategyAsc implements Strategy {
  doAlgorithm(data: number[]): number[] {
    return data.slice().sort((a, b) => a - b);
  }
}