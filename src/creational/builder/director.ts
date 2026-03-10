import { Pizza } from "./entity";
import { PizzaBuilder } from "./entity_builder";

// Director (опціонально) - знає, як будувати певні конфігурації
export class PizzaDirector {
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

  makeVolodarka(): Pizza {
    return this.builder
      .setSize("Small")
      .addCheese()
      .addPepperoni()
      .addMushrooms()
      .addOlives()
      .build();
  }
}