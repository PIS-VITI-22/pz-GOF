interface PaymentProcessor {
  pay(amount: number): string;
}

class LegacyPayPal {
  makePayment(valueUsd: number): string {
    return `Paid $${valueUsd} via LegacyPayPal 🅿️`;
  }
}

class PayPalAdapter implements PaymentProcessor {
  private legacy: LegacyPayPal;

  constructor(legacy: LegacyPayPal) {
    this.legacy = legacy;
  }

  pay(amount: number): string {
    return this.legacy.makePayment(amount);
  }
}

function antiExample(amount: number): string {
  const paypal = new LegacyPayPal();
  return paypal.makePayment(amount);
}

export function demoAdapter(): void {
  console.log("== Adapter ==");

  console.log("Anti-example:", antiExample(10));

  const processor: PaymentProcessor = new PayPalAdapter(new LegacyPayPal());
  console.log("Adapter:", processor.pay(25));

  console.log("Problem: різні API. Solution: адаптер між інтерфейсами.");
}
