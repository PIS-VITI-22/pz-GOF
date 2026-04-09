interface RouteStrategy {
  buildRoute(from: string, to: string): string;
}

class CarStrategy implements RouteStrategy {
  buildRoute(from: string, to: string): string {
    return `Car route from ${from} to ${to} via highway`;
  }
}

class WalkingStrategy implements RouteStrategy {
  buildRoute(from: string, to: string): string {
    return `Walking route from ${from} to ${to} through short streets`;
  }
}

class Navigator {
  constructor(private strategy: RouteStrategy) {}

  setStrategy(strategy: RouteStrategy): void {
    this.strategy = strategy;
  }

  navigate(from: string, to: string): string {
    return this.strategy.buildRoute(from, to);
  }
}

export function runStrategyDemo(): void {
  console.log('\n=== Behavioral: Strategy ===');
  console.log('Problem: one algorithm should be replaceable at runtime without giant conditional blocks.');
  console.log('Anti-example: a single Navigator class with many if/else branches for each route type.');

  const navigator = new Navigator(new CarStrategy());
  console.log(navigator.navigate('Base', 'Warehouse'));

  navigator.setStrategy(new WalkingStrategy());
  console.log(navigator.navigate('Base', 'Checkpoint'));
  console.log('Improvement: algorithms are isolated, interchangeable, and easier to test.');
}
