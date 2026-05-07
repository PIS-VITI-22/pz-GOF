// Strategy — дозволяє змінювати алгоритм поведінки під час виконання

interface IPaymentStrategy {
  pay(amount: number): void;
}

class CashPayment implements IPaymentStrategy {
  pay(amount: number): void {
    console.log(`[Cash] Оплата готівкою: $${amount}`);
  }
}

class CardPayment implements IPaymentStrategy {
  pay(amount: number): void {
    console.log(`[Card] Оплата карткою: $${amount}`);
  }
}

class CryptoPayment implements IPaymentStrategy {
  pay(amount: number): void {
    console.log(`[Crypto] Оплата криптовалютою: $${amount}`);
  }
}

// Контекст — використовує стратегію
class Checkout {
  constructor(private strategy: IPaymentStrategy) {}

  setStrategy(strategy: IPaymentStrategy): void {
    this.strategy = strategy;
  }

  pay(amount: number): void {
    this.strategy.pay(amount);
  }
}

export { IPaymentStrategy, CashPayment, CardPayment, CryptoPayment, Checkout };
