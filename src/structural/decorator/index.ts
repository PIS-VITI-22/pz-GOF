// Decorator — додає нову поведінку об'єкту без зміни його класу

interface ICoffee {
  cost(): number;
  description(): string;
}

class SimpleCoffee implements ICoffee {
  cost(): number { return 20; }
  description(): string { return 'Кава'; }
}

// Базовий декоратор
abstract class CoffeeDecorator implements ICoffee {
  constructor(protected coffee: ICoffee) {}
  abstract cost(): number;
  abstract description(): string;
}

class MilkDecorator extends CoffeeDecorator {
  cost(): number { return this.coffee.cost() + 5; }
  description(): string { return this.coffee.description() + ' + молоко'; }
}

class SugarDecorator extends CoffeeDecorator {
  cost(): number { return this.coffee.cost() + 3; }
  description(): string { return this.coffee.description() + ' + цукор'; }
}

class VanillaDecorator extends CoffeeDecorator {
  cost(): number { return this.coffee.cost() + 8; }
  description(): string { return this.coffee.description() + ' + ваніль'; }
}

export { ICoffee, SimpleCoffee, MilkDecorator, SugarDecorator, VanillaDecorator };
