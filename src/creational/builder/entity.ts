// Builder Pattern
// Дозволяє створювати складні об'єкти крок за кроком

// Продукт

export class Pizza {
  private size: string = "";
  private cheese: boolean = false;
  private pepperoni: boolean = false;
  private mushrooms: boolean = false;
  private olives: boolean = false;
  private becon: boolean = false;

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

  setBecon(becon: boolean): void {
    this.becon = becon;
  }

  describe(): void {
    console.log(`🍕 Pizza: ${this.size} size`);
    const toppings: string[] = [];
    if (this.cheese) toppings.push("cheese");
    if (this.pepperoni) toppings.push("pepperoni");
    if (this.mushrooms) toppings.push("mushrooms");
    if (this.olives) toppings.push("olives");
    if (this.becon) toppings.push("becon");
    
    console.log(`   Toppings: ${toppings.length > 0 ? toppings.join(", ") : "none"}`);
  }
}