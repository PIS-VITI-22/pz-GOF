import { CarBuilder } from '../src/creational/builder/CarBuilder';
import { GarageRegistry } from '../src/creational/singleton/GarageRegistry';
import { BasicCar } from '../src/structural/decorator/BasicCar';
import { GpsDecorator } from '../src/structural/decorator/GpsDecorator';
import { SunroofDecorator } from '../src/structural/decorator/SunroofDecorator';
import { EngineAdapter } from '../src/structural/adapter/EngineAdapter';
import { OldEngine } from '../src/structural/adapter/OldEngine';
import { Navigator } from '../src/behavioral/strategy/Navigator';
import { CityDriveStrategy } from '../src/behavioral/strategy/CityDriveStrategy';
import { HighwayDriveStrategy } from '../src/behavioral/strategy/HighwayDriveStrategy';
import { CarAlarm } from '../src/behavioral/observer/CarAlarm';
import { OwnerNotifier } from '../src/behavioral/observer/OwnerNotifier';

describe('Builder', () => {
  test('builds car with correct fields', () => {
    const car = new CarBuilder()
      .setBrand('Toyota')
      .setModel('Camry')
      .setColor('Red')
      .setEngine('2.0L')
      .setSeats(5)
      .build();

    expect(car.brand).toBe('Toyota');
    expect(car.model).toBe('Camry');
    expect(car.color).toBe('Red');
    expect(car.engine).toBe('2.0L');
    expect(car.seats).toBe(5);
  });

  test('builds car with partial fields', () => {
    const car = new CarBuilder().setBrand('BMW').build();
    expect(car.brand).toBe('BMW');
    expect(car.model).toBe('');
  });
});

describe('Singleton', () => {
  test('returns same instance', () => {
    const g1 = GarageRegistry.getInstance();
    const g2 = GarageRegistry.getInstance();
    expect(g1).toBe(g2);
  });

  test('stores cars', () => {
    const garage = GarageRegistry.getInstance();
    const before = garage.getCars().length;
    garage.addCar('Test Car');
    expect(garage.getCars().length).toBe(before + 1);
  });
});

describe('Decorator', () => {
  test('basic car has base price', () => {
    const car = new BasicCar();
    expect(car.getPrice()).toBe(10000);
    expect(car.getDescription()).toBe('Basic car');
  });

  test('GPS adds 500 to price', () => {
    const car = new GpsDecorator(new BasicCar());
    expect(car.getPrice()).toBe(10500);
    expect(car.getDescription()).toContain('GPS');
  });

  test('sunroof adds 1200 to price', () => {
    const car = new SunroofDecorator(new BasicCar());
    expect(car.getPrice()).toBe(11200);
  });

  test('stacking decorators adds all extras', () => {
    const car = new SunroofDecorator(new GpsDecorator(new BasicCar()));
    expect(car.getPrice()).toBe(11700);
    expect(car.getDescription()).toContain('GPS');
    expect(car.getDescription()).toContain('Sunroof');
  });
});

describe('Adapter', () => {
  test('adapter wraps old engine', () => {
    const adapter = new EngineAdapter();
    expect(() => adapter.start()).not.toThrow();
    expect(() => adapter.stop()).not.toThrow();
  });

  test('old engine has different method names', () => {
    const old = new OldEngine();
    expect(typeof old.startOldWay).toBe('function');
    expect(typeof (old as any).start).toBe('undefined');
  });
});

describe('Strategy', () => {
  test('city strategy drives at 60', () => {
    const spy = jest.spyOn(console, 'log').mockImplementation(() => {});
    const nav = new Navigator(new CityDriveStrategy());
    nav.navigate('Market');
    expect(spy).toHaveBeenCalledWith(expect.stringContaining('60'));
    spy.mockRestore();
  });

  test('highway strategy drives at 120', () => {
    const spy = jest.spyOn(console, 'log').mockImplementation(() => {});
    const nav = new Navigator(new HighwayDriveStrategy());
    nav.navigate('Airport');
    expect(spy).toHaveBeenCalledWith(expect.stringContaining('120'));
    spy.mockRestore();
  });

  test('can switch strategy', () => {
    const spy = jest.spyOn(console, 'log').mockImplementation(() => {});
    const nav = new Navigator(new CityDriveStrategy());
    nav.setStrategy(new HighwayDriveStrategy());
    nav.navigate('Airport');
    expect(spy).toHaveBeenCalledWith(expect.stringContaining('120'));
    spy.mockRestore();
  });
});

describe('Observer', () => {
  test('notifies all subscribers', () => {
    const messages: string[] = [];
    const alarm = new CarAlarm();
    const owner = new OwnerNotifier('Oleksandr');
    const spy = jest.spyOn(owner, 'update').mockImplementation((e) => messages.push(e));
    alarm.subscribe(owner);
    alarm.trigger('Motion detected');
    expect(messages).toContain('Motion detected');
    spy.mockRestore();
  });

  test('does not notify after unsubscribe', () => {
    const messages: string[] = [];
    const alarm = new CarAlarm();
    const owner = new OwnerNotifier('Test');
    const spy = jest.spyOn(owner, 'update').mockImplementation((e) => messages.push(e));
    alarm.subscribe(owner);
    alarm.unsubscribe(owner);
    alarm.trigger('Door opened');
    expect(messages).toHaveLength(0);
    spy.mockRestore();
  });
});
