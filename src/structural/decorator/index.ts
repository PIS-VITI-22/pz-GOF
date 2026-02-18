/**
 * Декоратор - дозволяє динамічно додавати нову поведінку до 
 * об'єктів, не змінюючи їх класів.
 */

interface Coffee {
  cost(): number;
  description(): string;
}

class SimpleCoffee implements Coffee {
  cost() { return 30; }
  description() { return 'Кава'; }
}

class MilkDecorator implements Coffee {
  constructor(private coffee: Coffee) {}
  cost() { return this.coffee.cost() + 10; }
  description() { return this.coffee.description() + ' + молоко'; }
}

class SugarDecorator implements Coffee {
  constructor(private coffee: Coffee) {}
  cost() { return this.coffee.cost() + 5; }
  description() { return this.coffee.description() + ' + цукор'; }
}

export function decoratorDemo() {
  console.log('\n=== DECORATOR ===');
  let coffee: Coffee = new SimpleCoffee();
  console.log(`${coffee.description()} = ${coffee.cost()} грн`);

  coffee = new MilkDecorator(coffee);
  console.log(`${coffee.description()} = ${coffee.cost()} грн`);

  coffee = new SugarDecorator(coffee);
  console.log(`${coffee.description()} = ${coffee.cost()} грн`);
}
