export interface Coffee {
  cost(): number;
}

export class SimpleCoffee implements Coffee {
  cost(): number {
    return 10;
  }
}

export class MilkDecorator implements Coffee {
  constructor(private coffee: Coffee) {}

  cost(): number {
    return this.coffee.cost() + 5;
  }
}