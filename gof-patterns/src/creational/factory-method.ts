// Factory Method Pattern
// Дозволяє створювати об'єкти без явного вказування їх класів

// Інтерфейс продукту
interface Vehicle {
  drive(): void;
  getType(): string;
}

// Конкретні продукти
class Car implements Vehicle {
  drive(): void {
    console.log("🚗 Driving a car on the road");
  }

  getType(): string {
    return "Car";
  }
}

class Bike implements Vehicle {
  drive(): void {
    console.log("🚴 Riding a bike on the path");
  }

  getType(): string {
    return "Bike";
  }
}

class Truck implements Vehicle {
  drive(): void {
    console.log("🚚 Driving a truck on the highway");
  }

  getType(): string {
    return "Truck";
  }
}

// Абстрактний створювач
abstract class VehicleFactory {
  // Factory Method
  abstract createVehicle(): Vehicle;

  // Шаблонний метод, що використовує Factory Method
  deliver(): void {
    const vehicle = this.createVehicle();
    console.log(`Created: ${vehicle.getType()}`);
    vehicle.drive();
  }
}

// Конкретні створювачі
class CarFactory extends VehicleFactory {
  createVehicle(): Vehicle {
    return new Car();
  }
}

class BikeFactory extends VehicleFactory {
  createVehicle(): Vehicle {
    return new Bike();
  }
}

class TruckFactory extends VehicleFactory {
  createVehicle(): Vehicle {
    return new Truck();
  }
}

// Демонстрація
export function demoFactoryMethod() {
  console.log("\n=== FACTORY METHOD PATTERN ===");
  console.log("Проблема: Потрібно створювати різні типи транспорту без прив'язки до конкретних класів\n");

  const factories: VehicleFactory[] = [
    new CarFactory(),
    new BikeFactory(),
    new TruckFactory(),
  ];

  factories.forEach((factory) => {
    factory.deliver();
    console.log();
  });

  console.log("✅ Factory Method дозволяє делегувати створення об'єктів підкласам");
}

demoFactoryMethod();