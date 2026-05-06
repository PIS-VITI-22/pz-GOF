interface Transport {
  deliver(): void;
}

class Truck implements Transport {
  deliver() {
    console.log("Truck delivery");
  }
}

class Ship implements Transport {
  deliver() {
    console.log("Ship delivery");
  }
}

export class TransportFactory {
  static create(type: string): Transport {
    if (type === "truck") return new Truck();
    return new Ship();
  }
}