/**
 * Патерн: Decorator
 * Проблема: Потрібно динамічно розраховувати вартість кави з різними добавками (молоко, сироп, кориця).
 * Анти-приклад: Створення класів `CoffeeWithMilk`, `CoffeeWithMilkAndSyrup` (експоненційне зростання класів).
 */

interface Coffee {
    getCost(): number;
    getDescription(): string;
}

class BaseEspresso implements Coffee {
    getCost(): number { return 40; }
    getDescription(): string { return "Еспресо"; }
}

abstract class CoffeeAddon implements Coffee {
    constructor(protected coffee: Coffee) {}
    getCost(): number { return this.coffee.getCost(); }
    getDescription(): string { return this.coffee.getDescription(); }
}

class MilkAddon extends CoffeeAddon {
    getCost(): number { return super.getCost() + 15; }
    getDescription(): string { return super.getDescription() + ", Молоко"; }
}

class CaramelAddon extends CoffeeAddon {
    getCost(): number { return super.getCost() + 20; }
    getDescription(): string { return super.getDescription() + ", Карамельний сироп"; }
}

export function testDecoratorCoffee() {
    console.log("--- Decorator (Coffee) ---");
    let myOrder: Coffee = new BaseEspresso();

    myOrder = new MilkAddon(myOrder); // Додаємо молоко
    myOrder = new CaramelAddon(myOrder); // Додаємо карамель

    console.log(`Замовлення: ${myOrder.getDescription()}`);
    console.log(`До сплати: ${myOrder.getCost()} грн`);
    console.log("");
}