// Strategy

interface PaymentStrategy {
  pay(amount: number): void;
}

class CardPayment implements PaymentStrategy {
  pay(amount: number): void {
    console.log(`Paid ${amount} with card 💳`);
  }
}

class CashPayment implements PaymentStrategy {
  pay(amount: number): void {
    console.log(`Paid ${amount} with cash 💵`);
  }
}

class PaymentContext {
  constructor(private strategy: PaymentStrategy) {}

  execute(amount: number) {
    this.strategy.pay(amount);
  }
}

export function runStrategy() {
  new PaymentContext(new CardPayment()).execute(100);
  new PaymentContext(new CashPayment()).execute(50);
}
