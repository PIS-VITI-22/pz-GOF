interface Transport {
  deliver(): string;
}

class Truck implements Transport {
  deliver(): string {
    return "Deliver by land 🚚";
  }
}

class Ship implements Transport {
  deliver(): string {
    return "Deliver by sea 🚢";
  }
}

abstract class Logistics {
  protected abstract createTransport(): Transport;

  planDelivery(): void {
    const transport = this.createTransport();
    console.log(transport.deliver());
  }
}

class RoadLogistics extends Logistics {
  protected createTransport(): Transport {
    return new Truck();
  }
}

class SeaLogistics extends Logistics {
  protected createTransport(): Transport {
    return new Ship();
  }
}

export function demoFactoryMethod(): void {
  console.log("== Factory Method ==");
  new RoadLogistics().planDelivery();
  new SeaLogistics().planDelivery();
}
