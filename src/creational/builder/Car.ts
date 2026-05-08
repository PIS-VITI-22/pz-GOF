export class Car {
  brand: string = '';
  model: string = '';
  color: string = '';
  engine: string = '';
  seats: number = 0;

  describe(): void {
    console.log(`Car: ${this.brand} ${this.model}, color: ${this.color}, engine: ${this.engine}, seats: ${this.seats}`);
  }
}
