// Decorator

interface Coffee {
  cost(): number;
}

class BasicCoffee implements Coffee {
  cost(): number {
    return 5;
  }
}

class MilkDecorator implements Coffee {
  constructor(private coffee: Coffee) {}

  cost(): number {
    return this.coffee.cost() + 2;
  }
}

export function runDecorator() {
  const coffee = new MilkDecorator(new BasicCoffee());
  console.log("Coffee cost:", coffee.cost());
}
