export interface Strategy {
  execute(a: number, b: number): number;
}

export class Add implements Strategy {
  execute(a: number, b: number) {
    return a + b;
  }
}

export class Multiply implements Strategy {
  execute(a: number, b: number) {
    return a * b;
  }
}

export class Context {
  constructor(private strategy: Strategy) {}

  setStrategy(strategy: Strategy) {
    this.strategy = strategy;
  }

  execute(a: number, b: number) {
    return this.strategy.execute(a, b);
  }
}