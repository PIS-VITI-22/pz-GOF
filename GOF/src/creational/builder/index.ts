// Builder: покрокове створення складного об'єкта, щоб не мати "конструктор-монстр".

type Size = "S" | "M" | "L";

class Pizza {
  public size: Size;
  public cheese: boolean;
  public pepperoni: boolean;
  public mushrooms: boolean;

  constructor(
    size: Size,
    cheese: boolean,
    pepperoni: boolean,
    mushrooms: boolean
  ) {
    this.size = size;
    this.cheese = cheese;
    this.pepperoni = pepperoni;
    this.mushrooms = mushrooms;
  }

  describe(): string {
    return `Pizza ${this.size} | cheese=${this.cheese} | pepperoni=${this.pepperoni} | mushrooms=${this.mushrooms}`;
  }
}

// Anti-example: багато параметрів у конструкторі (погано читається)
function antiExamplePizza(): Pizza {
  return new Pizza("L", true, true, false);
}

class PizzaBuilder {
  private size: Size = "M";
  private cheese = false;
  private pepperoni = false;
  private mushrooms = false;

  setSize(size: Size): this {
    this.size = size;
    return this;
  }
  addCheese(): this {
    this.cheese = true;
    return this;
  }
  addPepperoni(): this {
    this.pepperoni = true;
    return this;
  }
  addMushrooms(): this {
    this.mushrooms = true;
    return this;
  }

  build(): Pizza {
    return new Pizza(this.size, this.cheese, this.pepperoni, this.mushrooms);
  }
}

export function demoBuilder(): void {
  console.log("== Builder ==");

  console.log("Anti-example:", antiExamplePizza().describe());

  const pizza = new PizzaBuilder()
    .setSize("L")
    .addCheese()
    .addPepperoni()
    .build();

  console.log("Builder:", pizza.describe());
  console.log("Problem: багато параметрів. Solution: покрокова збірка.");
}
