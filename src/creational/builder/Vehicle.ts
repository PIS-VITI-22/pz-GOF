export class Vehicle {
  brand: string = '';
  engine: string = '';
  color: string = '';
  seats: number = 5;
  hasGPS: boolean = false;

  describe(): void {
    console.log(`Автомобіль: ${this.brand}`);
    console.log(`  Двигун: ${this.engine}`);
    console.log(`  Колір: ${this.color}`);
    console.log(`  Місць: ${this.seats}`);
    console.log(`  GPS: ${this.hasGPS ? 'так' : 'ні'}`);
  }
}
