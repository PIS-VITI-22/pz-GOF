import { Pizza } from "./entity";

// Builder
export class PizzaBuilder {
  private pizza: Pizza;

  constructor() {
    this.pizza = new Pizza();
  }

  setSize(size: string): PizzaBuilder {
    this.pizza.setSize(size);
    return this;
  }

  addCheese(): PizzaBuilder {
    this.pizza.setCheese(true);
    return this;
  }

  addPepperoni(): PizzaBuilder {
    this.pizza.setPepperoni(true);
    return this;
  }

  addMushrooms(): PizzaBuilder {
    this.pizza.setMushrooms(true);
    return this;
  }

  addOlives(): PizzaBuilder {
    this.pizza.setOlives(true);
    return this;
  }

  addBecon(): PizzaBuilder {
    this.pizza.setBecon(true);
    return this;
  }

  build(): Pizza {
    return this.pizza;
  }

  reset(): void {
    this.pizza = new Pizza();
  }
}