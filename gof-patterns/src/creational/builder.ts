// Builder Pattern
// Дозволяє створювати складні об'єкти крок за кроком

// Продукт
class Pizza {
  private size: string = "";
  private cheese: boolean = false;
  private pepperoni: boolean = false;
  private mushrooms: boolean = false;
  private olives: boolean = false;

  setSize(size: string): void {
    this.size = size;
  }

  setCheese(cheese: boolean): void {
    this.cheese = cheese;
  }

  setPepperoni(pepperoni: boolean): void {
    this.pepperoni = pepperoni;
  }

  setMushrooms(mushrooms: boolean): void {
    this.mushrooms = mushrooms;
  }

  setOlives(olives: boolean): void {
    this.olives = olives;
  }

  describe(): void {
    console.log(`🍕 Pizza: ${this.size} size`);
    const toppings: string[] = [];
    if (this.cheese) toppings.push("cheese");
    if (this.pepperoni) toppings.push("pepperoni");
    if (this.mushrooms) toppings.push("mushrooms");
    if (this.olives) toppings.push("olives");
    
    console.log(`   Toppings: ${toppings.length > 0 ? toppings.join(", ") : "none"}`);
  }
}

// Builder
class PizzaBuilder {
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

  build(): Pizza {
    return this.pizza;
  }

  reset(): void {
    this.pizza = new Pizza();
  }
}

// Director (опціонально) - знає, як будувати певні конфігурації
class PizzaDirector {
  constructor(private builder: PizzaBuilder) {}

  makeMargherita(): Pizza {
    return this.builder
      .setSize("Medium")
      .addCheese()
      .build();
  }

  makePepperoniSpecial(): Pizza {
    return this.builder
      .setSize("Large")
      .addCheese()
      .addPepperoni()
      .addMushrooms()
      .build();
  }

  makeVegetarian(): Pizza {
    return this.builder
      .setSize("Medium")
      .addCheese()
      .addMushrooms()
      .addOlives()
      .build();
  }
}

// Демонстрація
export function demoBuilder() {
  console.log("\n=== BUILDER PATTERN ===");
  console.log("Проблема: Потрібно створювати складні об'єкти з багатьма опціями\n");

  const builder = new PizzaBuilder();

  // Створення за допомогою builder напряму
  console.log("1. Custom pizza:");
  const customPizza = builder
    .setSize("Small")
    .addCheese()
    .addOlives()
    .build();
  customPizza.describe();

  // Створення за допомогою Director
  const director = new PizzaDirector(builder);

  console.log("\n2. Margherita (via Director):");
  builder.reset();
  const margherita = director.makeMargherita();
  margherita.describe();

  console.log("\n3. Pepperoni Special (via Director):");
  builder.reset();
  const pepperoni = director.makePepperoniSpecial();
  pepperoni.describe();

  console.log("\n4. Vegetarian (via Director):");
  builder.reset();
  const vegetarian = director.makeVegetarian();
  vegetarian.describe();

  console.log("\n✅ Builder дозволяє створювати різні варіації об'єкта використовуючи той самий код");
}

demoBuilder();