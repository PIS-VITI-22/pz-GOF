// Decorator Pattern
// Дозволяє динамічно додавати об'єктам нову функціональність

// Базовий компонент
interface Coffee {
  getCost(): number;
  getDescription(): string;
}

// Конкретний компонент
class SimpleCoffee implements Coffee {
  getCost(): number {
    return 10;
  }

  getDescription(): string {
    return "Simple coffee";
  }
}

// Базовий декоратор
abstract class CoffeeDecorator implements Coffee {
  constructor(protected coffee: Coffee) {}

  getCost(): number {
    return this.coffee.getCost();
  }

  getDescription(): string {
    return this.coffee.getDescription();
  }
}

// Конкретні декоратори
class MilkDecorator extends CoffeeDecorator {
  getCost(): number {
    return this.coffee.getCost() + 2;
  }

  getDescription(): string {
    return this.coffee.getDescription() + ", milk";
  }
}

class SugarDecorator extends CoffeeDecorator {
  getCost(): number {
    return this.coffee.getCost() + 1;
  }

  getDescription(): string {
    return this.coffee.getDescription() + ", sugar";
  }
}

class WhippedCreamDecorator extends CoffeeDecorator {
  getCost(): number {
    return this.coffee.getCost() + 3;
  }

  getDescription(): string {
    return this.coffee.getDescription() + ", whipped cream";
  }
}

class CaramelDecorator extends CoffeeDecorator {
  getCost(): number {
    return this.coffee.getCost() + 2.5;
  }

  getDescription(): string {
    return this.coffee.getDescription() + ", caramel";
  }
}

// Демонстрація
export function demoDecorator() {
  console.log("\n=== DECORATOR PATTERN ===");
  console.log("Проблема: Потрібно динамічно додавати функціональність до об'єктів\n");

  // Проста кава
  let coffee: Coffee = new SimpleCoffee();
  console.log(`☕ ${coffee.getDescription()}`);
  console.log(`   Cost: $${coffee.getCost()}\n`);

  // Кава з молоком
  coffee = new MilkDecorator(coffee);
  console.log(`☕ ${coffee.getDescription()}`);
  console.log(`   Cost: $${coffee.getCost()}\n`);

  // Кава з молоком і цукром
  coffee = new SugarDecorator(coffee);
  console.log(`☕ ${coffee.getDescription()}`);
  console.log(`   Cost: $${coffee.getCost()}\n`);

  // Складна кава
  let fancyCoffee: Coffee = new SimpleCoffee();
  fancyCoffee = new MilkDecorator(fancyCoffee);
  fancyCoffee = new WhippedCreamDecorator(fancyCoffee);
  fancyCoffee = new CaramelDecorator(fancyCoffee);
  fancyCoffee = new SugarDecorator(fancyCoffee);

  console.log(`☕ ${fancyCoffee.getDescription()}`);
  console.log(`   Cost: $${fancyCoffee.getCost()}`);

  console.log("\n✅ Decorator дозволяє обгортати об'єкти для додавання нової функціональності");
}