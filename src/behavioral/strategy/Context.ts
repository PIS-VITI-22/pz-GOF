import { Strategy } from './Strategy';
export class Context {
  private strategy: Strategy;

  constructor(strategy: Strategy) {
    this.strategy = strategy;
  }

  setStrategy(strategy: Strategy): void {
    this.strategy = strategy;
  }

  // Демонстрація виконання бізнес-логіки через поточну стратегію
  doSomeBusinessLogic(data: number[]): void {
    console.log('Context: input', data);
    const result = this.strategy.doAlgorithm(data);
    console.log('Result:', result);
  }
}
