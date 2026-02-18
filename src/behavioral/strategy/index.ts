/**
 * Стратегія - дозволяє вибирати алгоритм виконання певної задачі під 
 * час виконання програми.
 * 
 */

interface PaymentStrategy {
  pay(amount: number): string;
}

class CardPayment implements PaymentStrategy {
  pay(amount: number) { return `Оплачено карткою: ${amount} грн`; }
}

class CashPayment implements PaymentStrategy {
  pay(amount: number) { return `Оплачено готівкою: ${amount} грн`; }
}

class Checkout {
  constructor(private strategy: PaymentStrategy) {}
  process(amount: number) { return this.strategy.pay(amount); }
}

export function strategyDemo() {
  console.log('\n=== STRATEGY ===');
  console.log(new Checkout(new CardPayment()).process(500));
  console.log(new Checkout(new CashPayment()).process(500));
}
