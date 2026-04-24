interface DiscountStrategy {
  apply(price: number): number;
}

class NoDiscount implements DiscountStrategy {
  apply(price: number): number {
    return price;
  }
}

class StudentDiscount implements DiscountStrategy {
  apply(price: number): number {
    return price * 0.9;
  }
}

class BlackFridayDiscount implements DiscountStrategy {
  apply(price: number): number {
    return price * 0.6;
  }
}

class Checkout {
  private strategy: DiscountStrategy;

  constructor(strategy: DiscountStrategy) {
    this.strategy = strategy;
  }

  setStrategy(strategy: DiscountStrategy): void {
    this.strategy = strategy;
  }

  total(price: number): number {
    return this.strategy.apply(price);
  }
}

// Anti-example: if/else
function antiExample(mode: "none" | "student" | "bf", price: number): number {
  if (mode === "student") return price * 0.9;
  if (mode === "bf") return price * 0.6;
  return price;
}

export function demoStrategy(): void {
  console.log("== Strategy ==");

  console.log("Anti-example:", antiExample("student", 100));

  const checkout = new Checkout(new NoDiscount());
  console.log("No discount:", checkout.total(100));

  checkout.setStrategy(new StudentDiscount());
  console.log("Student:", checkout.total(100));

  checkout.setStrategy(new BlackFridayDiscount());
  console.log("Black Friday:", checkout.total(100));

  console.log("Problem: if/else для алгоритмів. Solution: Strategy.");
}
