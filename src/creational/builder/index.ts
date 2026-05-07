// Builder — будує складний об'єкт крок за кроком

class Pizza {
  size: string = '';
  crust: string = '';
  sauce: string = '';
  toppings: string[] = [];

  describe(): void {
    console.log(`[Pizza] ${this.size} | ${this.crust} | ${this.sauce} | ${this.toppings.join(', ')}`);
  }
}

class PizzaBuilder {
  private pizza: Pizza = new Pizza();

  setSize(size: string): this {
    this.pizza.size = size;
    return this;
  }

  setCrust(crust: string): this {
    this.pizza.crust = crust;
    return this;
  }

  setSauce(sauce: string): this {
    this.pizza.sauce = sauce;
    return this;
  }

  addTopping(topping: string): this {
    this.pizza.toppings.push(topping);
    return this;
  }

  build(): Pizza {
    const result = this.pizza;
    this.pizza = new Pizza();
    return result;
  }
}

export { Pizza, PizzaBuilder };
