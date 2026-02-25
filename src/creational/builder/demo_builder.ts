import { Pizza } from "./entity";
import { PizzaBuilder } from "./entity_builder";
import { PizzaDirector } from "./director";
import { makeVolodarkaPizza } from "./volodarka_pizza";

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

  const volodarkaPizza = makeVolodarkaPizza();
  console.log("\n5. Volodarka (via seperate implementation):");

  console.log("\n✅ Builder дозволяє створювати різні варіації об'єкта використовуючи той самий код");
}

demoBuilder();