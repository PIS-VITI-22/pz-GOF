  import { PizzaBuilder } from "./entity_builder";
  
  export function makeVolodarkaPizza() {

      const builder = new PizzaBuilder();

      console.log("Volodarka pizza:");
      const volodarkaPizza = builder
        .setSize("Small")
        .addBecon()
        .addCheese()
        .addOlives()
        .build();
      volodarkaPizza.describe();
  }
