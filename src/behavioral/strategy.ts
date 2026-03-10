// Strategy Pattern
// Дозволяє визначити сімейство алгоритмів, інкапсулювати кожен і зробити їх взаємозамінними

// Інтерфейс стратегії
interface PaymentStrategy {
  pay(amount: number): void;
}

// Конкретні стратегії
class CreditCardPayment implements PaymentStrategy {
  constructor(
    private cardNumber: string,
    private cvv: string,
    private expiryDate: string
  ) {}

  pay(amount: number): void {
    console.log(`💳 Paid $${amount} using Credit Card`);
    console.log(`   Card: **** **** **** ${this.cardNumber.slice(-4)}`);
  }
}

class PayPalPayment implements PaymentStrategy {
  constructor(private email: string) {}

  pay(amount: number): void {
    console.log(`📧 Paid $${amount} using PayPal`);
    console.log(`   Account: ${this.email}`);
  }
}

class CryptoPayment implements PaymentStrategy {
  constructor(private walletAddress: string) {}

  pay(amount: number): void {
    console.log(`₿ Paid $${amount} using Cryptocurrency`);
    console.log(`   Wallet: ${this.walletAddress.slice(0, 10)}...`);
  }
}

class CashPayment implements PaymentStrategy {
  pay(amount: number): void {
    console.log(`💵 Paid $${amount} in Cash`);
  }
}

// Контекст
class ShoppingCart {
  private items: { name: string; price: number }[] = [];
  private paymentStrategy?: PaymentStrategy;

  addItem(name: string, price: number): void {
    this.items.push({ name, price });
    console.log(`➕ Added "${name}" for $${price}`);
  }

  setPaymentStrategy(strategy: PaymentStrategy): void {
    this.paymentStrategy = strategy;
  }

  calculateTotal(): number {
    return this.items.reduce((sum, item) => sum + item.price, 0);
  }

  checkout(): void {
    if (!this.paymentStrategy) {
      console.log("❌ Please select a payment method");
      return;
    }

    const total = this.calculateTotal();
    console.log("\n🛒 Shopping Cart:");
    this.items.forEach((item) => {
      console.log(`   - ${item.name}: $${item.price}`);
    });
    console.log(`   Total: $${total}\n`);

    this.paymentStrategy.pay(total);
    console.log("✅ Payment successful!\n");
  }
}

// Демонстрація
export function demoStrategy() {
  console.log("\n=== STRATEGY PATTERN ===");
  console.log("Проблема: Потрібно використовувати різні алгоритми (методи оплати) в залежності від ситуації\n");

  // Оплата кредитною карткою
  console.log("1️⃣  Customer 1 - Credit Card:");
  const cart1 = new ShoppingCart();
  cart1.addItem("Laptop", 1000);
  cart1.addItem("Mouse", 25);
  cart1.setPaymentStrategy(
    new CreditCardPayment("1234567812345678", "123", "12/25")
  );
  cart1.checkout();

  // Оплата PayPal
  console.log("2️⃣  Customer 2 - PayPal:");
  const cart2 = new ShoppingCart();
  cart2.addItem("Book", 15);
  cart2.addItem("Pen", 2);
  cart2.setPaymentStrategy(new PayPalPayment("user@example.com"));
  cart2.checkout();

  // Оплата криптовалютою
  console.log("3️⃣  Customer 3 - Cryptocurrency:");
  const cart3 = new ShoppingCart();
  cart3.addItem("Phone", 800);
  cart3.setPaymentStrategy(
    new CryptoPayment("1A1zP1eP5QGefi2DMPTfTL5SLmv7DivfNa")
  );
  cart3.checkout();

  // Оплата готівкою
  console.log("4️⃣  Customer 4 - Cash:");
  const cart4 = new ShoppingCart();
  cart4.addItem("Coffee", 5);
  cart4.setPaymentStrategy(new CashPayment());
  cart4.checkout();

  console.log("✅ Strategy дозволяє легко змінювати алгоритми під час виконання");
}