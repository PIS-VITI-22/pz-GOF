export interface PaymentStrategy {
    pay(amount: number): void;
}

export class CreditCardPayment implements PaymentStrategy {
    pay(amount: number): void { console.log(`Paid ${amount} using Credit Card.`); }
}

export class PayPalPayment implements PaymentStrategy {
    pay(amount: number): void { console.log(`Paid ${amount} using PayPal.`); }
}

export class ShoppingCart {
    private strategy: PaymentStrategy;

    constructor(strategy: PaymentStrategy) {
        this.strategy = strategy;
    }

    public setPaymentStrategy(strategy: PaymentStrategy) {
        this.strategy = strategy;
    }

    public checkout(amount: number): void {
        this.strategy.pay(amount);
    }
}