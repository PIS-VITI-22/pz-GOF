// Проблема: Наявність багатьох схожих алгоритмів, які потрібно змінювати під час виконання.
// Рішення: Винесення алгоритмів в окремі класи та їх взаємозамінність.

interface PaymentStrategy {
    pay(amount: number): void;
}

export class CreditCardPayment implements PaymentStrategy {
    pay(amount: number): void {
        console.log(`Оплачено ${amount} грн за допомогою кредитної картки.`);
    }
}

export class PayPalPayment implements PaymentStrategy {
    pay(amount: number): void {
        console.log(`Оплачено ${amount} грн через PayPal.`);
    }
}

export class ShoppingCart {
    private strategy: PaymentStrategy;

    constructor(strategy: PaymentStrategy) {
        this.strategy = strategy;
    }

    setStrategy(strategy: PaymentStrategy) {
        this.strategy = strategy;
    }

    checkout(amount: number): void {
        this.strategy.pay(amount);
    }
}