import { CarBuilder } from '../src/creational/builder/CarBuilder';
import { GarageRegistry } from '../src/creational/singleton/GarageRegistry';
import { BasicCar } from '../src/structural/decorator/BasicCar';
import { GpsDecorator } from '../src/structural/decorator/GpsDecorator';
import { SunroofDecorator } from '../src/structural/decorator/SunroofDecorator';
import { EngineAdapter } from '../src/structural/adapter/EngineAdapter';
import { Navigator } from '../src/behavioral/strategy/Navigator';
import { CityDriveStrategy } from '../src/behavioral/strategy/CityDriveStrategy';
import { HighwayDriveStrategy } from '../src/behavioral/strategy/HighwayDriveStrategy';
import { CarAlarm } from '../src/behavioral/observer/CarAlarm';
import { OwnerNotifier } from '../src/behavioral/observer/OwnerNotifier';
import { SecurityService } from '../src/behavioral/observer/SecurityService';

// === Builder ===
console.log('=== Builder ===');
const car = new CarBuilder()
  .setBrand('Toyota')
  .setModel('Camry')
  .setColor('Black')
  .setEngine('2.5L V4')
  .setSeats(5)
  .build();
car.describe();

// === Singleton ===
console.log('\n=== Singleton ===');
const garage1 = GarageRegistry.getInstance();
const garage2 = GarageRegistry.getInstance();
garage1.addCar('Toyota Camry');
garage2.addCar('BMW X5');
console.log('Same instance:', garage1 === garage2);
console.log('Cars in garage:', garage1.getCars());

// === Decorator ===
console.log('\n=== Decorator ===');
let myCar = new BasicCar();
console.log(myCar.getDescription(), '->', myCar.getPrice());
const withGps = new GpsDecorator(myCar);
console.log(withGps.getDescription(), '->', withGps.getPrice());
const withGpsAndSunroof = new SunroofDecorator(withGps);
console.log(withGpsAndSunroof.getDescription(), '->', withGpsAndSunroof.getPrice());

// === Adapter ===
console.log('\n=== Adapter ===');
const engine = new EngineAdapter();
engine.start();
engine.stop();

// === Strategy ===
console.log('\n=== Strategy ===');
const navigator = new Navigator(new CityDriveStrategy());
navigator.navigate('City Center');
navigator.setStrategy(new HighwayDriveStrategy());
navigator.navigate('Airport');

// === Observer ===
console.log('\n=== Observer ===');
const alarm = new CarAlarm();
const owner = new OwnerNotifier('Oleksandr');
const security = new SecurityService();
alarm.subscribe(owner);
alarm.subscribe(security);
alarm.trigger('Motion detected');
alarm.unsubscribe(security);
alarm.trigger('Door opened');
