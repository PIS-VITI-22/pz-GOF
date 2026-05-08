import { VehicleBuilder } from '../src/creational/builder/VehicleBuilder';
import { GarageManager } from '../src/creational/singleton/GarageManager';
import { GPSAdapter } from '../src/structural/adapter/GPSAdapter';
import { CarRentalFacade } from '../src/structural/facade/CarRentalFacade';
import { TripCalculator } from '../src/behavioral/strategy/TripCalculator';
import { PetrolStrategy } from '../src/behavioral/strategy/PetrolStrategy';
import { ElectricStrategy } from '../src/behavioral/strategy/ElectricStrategy';
import { FuelMonitor } from '../src/behavioral/observer/FuelMonitor';
import { DashboardDisplay } from '../src/behavioral/observer/DashboardDisplay';
import { MobileAlert } from '../src/behavioral/observer/MobileAlert';

// === Builder ===
console.log('=== Builder ===');
const car = new VehicleBuilder()
  .setBrand('Toyota')
  .setEngine('2.0L бензин')
  .setColor('чорний')
  .setSeats(5)
  .addGPS()
  .build();
car.describe();

// === Singleton ===
console.log('\n=== Singleton ===');
const garage1 = GarageManager.getInstance();
const garage2 = GarageManager.getInstance();
garage1.addVehicle('Toyota Camry');
garage2.addVehicle('BMW X5');
garage1.listVehicles();
console.log(`Один і той самий об'єкт: ${garage1 === garage2}`);

// === Adapter ===
console.log('\n=== Adapter ===');
const navigator = new GPSAdapter();
console.log(navigator.getRoute('Київ', 'Львів'));

// === Facade ===
console.log('\n=== Facade ===');
const rental = new CarRentalFacade();
rental.rentCar('Mercedes C200', 3, 80);

// === Strategy ===
console.log('\n=== Strategy ===');
const trip = new TripCalculator(new PetrolStrategy());
console.log(`Бензин, 200 км: $${trip.getCost(200).toFixed(2)}`);
trip.setStrategy(new ElectricStrategy());
console.log(`Електро, 200 км: $${trip.getCost(200).toFixed(2)}`);

// === Observer ===
console.log('\n=== Observer ===');
const monitor = new FuelMonitor();
monitor.subscribe(new DashboardDisplay());
monitor.subscribe(new MobileAlert());
monitor.setFuelLevel(50);
monitor.setFuelLevel(15);
