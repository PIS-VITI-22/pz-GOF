interface Transport {
  deliver(): void;
}

class Truck implements Transport {
  deliver() {
    console.log("Доставка вантажівкою");
  }
}

export class RoadLogistics {
  createTransport(): Transport {
    return new Truck();
  }

  planDelivery() {
    const transport = this.createTransport();
    transport.deliver();
  }
}