/**
 * Strategy Pattern
 * 
 * Проблема: Алгоритм повинен вибиратися під час виконання программи
 * Рішення: Визначає сімейство алгоритмів, інкапсулює кожен і робить їх взаємозамінними
 */

// Interface для стратегії
export interface PaymentStrategy {
  pay(amount: number): void;
}

// Конкретні стратегії
export class CreditCardPayment implements PaymentStrategy {
  constructor(
    private cardNumber: string,
    private cardHolder: string
  ) {}

  pay(amount: number): void {
    console.log(
      `💳 Оплата кредитною карткою (${this.cardHolder}): ${amount}$`
    );
  }
}

export class PayPalPayment implements PaymentStrategy {
  constructor(private email: string) {}

  pay(amount: number): void {
    console.log(`📱 Оплата через PayPal (${this.email}): ${amount}$`);
  }
}

export class CryptocurrencyPayment implements PaymentStrategy {
  constructor(private walletAddress: string) {}

  pay(amount: number): void {
    console.log(`₿ Оплата криптовалютою (${this.walletAddress}): ${amount}$`);
  }
}

export class BankTransferPayment implements PaymentStrategy {
  constructor(
    private bankName: string,
    private accountNumber: string
  ) {}

  pay(amount: number): void {
    console.log(
      `🏦 Банківський переказ через ${this.bankName} (${this.accountNumber}): ${amount}$`
    );
  }
}

// Context - використовує стратегію
export class ShoppingCart {
  private items: Array<{ name: string; price: number }> = [];
  private paymentStrategy?: PaymentStrategy;

  addItem(name: string, price: number): void {
    this.items.push({ name, price });
    console.log(`📦 Товар додано до кошика: ${name} (${price}$)`);
  }

  setPaymentStrategy(strategy: PaymentStrategy): void {
    this.paymentStrategy = strategy;
  }

  getTotal(): number {
    return this.items.reduce((sum, item) => sum + item.price, 0);
  }

  checkout(): void {
    if (!this.paymentStrategy) {
      console.log("❌ Метод оплати не вибран");
      return;
    }

    const total = this.getTotal();
    console.log(`\n🛒 Оформлення покупки (${this.items.length} товарів)`);
    console.log(`   Сума: ${total}$`);
    this.paymentStrategy.pay(total);
    this.items = [];
    console.log("✅ Покупка завершена!\n");
  }

  displayCart(): void {
    if (this.items.length === 0) {
      console.log("🛒 Кошик порожній");
      return;
    }
    console.log("🛒 Вміст кошика:");
    this.items.forEach((item) => console.log(`  - ${item.name}: ${item.price}$`));
    console.log(`   Всього: ${this.getTotal()}$\n`);
  }
}
