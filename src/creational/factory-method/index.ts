export interface Transport {
  deliver(): string;
}

class Truck implements Transport {
  deliver(): string {
    return 'Truck delivers cargo by road';
  }
}

class Ship implements Transport {
  deliver(): string {
    return 'Ship delivers cargo by sea';
  }
}

abstract class Logistics {
  abstract createTransport(): Transport;

  planDelivery(): string {
    const transport = this.createTransport();
    return `Factory Method -> ${transport.deliver()}`;
  }
}

class RoadLogistics extends Logistics {
  createTransport(): Transport {
    return new Truck();
  }
}

class SeaLogistics extends Logistics {
  createTransport(): Transport {
    return new Ship();
  }
}

export function runFactoryMethodDemo(): void {
  console.log('\n=== Creational: Factory Method ===');
  console.log('Problem: client code should not depend on concrete transport classes.');
  console.log('Anti-example: if/else over new Truck()/new Ship() scattered through the app.');

  const road = new RoadLogistics();
  const sea = new SeaLogistics();

  console.log(road.planDelivery());
  console.log(sea.planDelivery());
  console.log('Improvement: object creation is delegated to subclasses, code is open for extension.');
}
