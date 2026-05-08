# Practical lesson pz-GOF  
# Реалізація GOF патернів проєктування  

> У цьому занятті студенти отримують практичний досвід імплементації класичних патернів проєктування (GoF — Gang of Four).  
> Мета — навчитися застосовувати породжувальні, структурні та поведінкові патерни для покращення архітектури програмних рішень.

---

## Реалізовані патерни

Домен: **система управління автомобілями**

### Породжувальні (Creational)

#### Builder — `src/creational/builder/`
Дозволяє будувати складний об'єкт `Car` крок за кроком.  
Без Builder: конструктор з 5+ параметрами важко читати.  
З Builder: кожне поле встановлюється зрозумілим методом.

```typescript
const car = new CarBuilder()
  .setBrand('Toyota')
  .setModel('Camry')
  .setColor('Black')
  .setEngine('2.5L V4')
  .setSeats(5)
  .build();
```

#### Singleton — `src/creational/singleton/`
`GarageRegistry` існує в одному екземплярі на весь додаток.  
Корисно, коли потрібен один спільний реєстр/сховище.

```typescript
const garage = GarageRegistry.getInstance();
garage.addCar('Toyota Camry');
```

---

### Структурні (Structural)

#### Decorator — `src/structural/decorator/`
Додає нові функції (`GPS`, `Sunroof`) до `BasicCar` без зміни класу.  
Можна накладати декілька декораторів.

```typescript
const car = new SunroofDecorator(new GpsDecorator(new BasicCar()));
console.log(car.getDescription()); // Basic car + GPS + Sunroof
console.log(car.getPrice());       // 11700
```

#### Adapter — `src/structural/adapter/`
`OldEngine` має методи `startOldWay()` / `stopOldWay()`.  
`EngineAdapter` адаптує їх до сучасного інтерфейсу `start()` / `stop()`.

```typescript
const engine: IEngine = new EngineAdapter();
engine.start(); // викликає startOldWay() всередині
```

---

### Поведінкові (Behavioral)

#### Strategy — `src/behavioral/strategy/`
`Navigator` може використовувати різні стратегії маршруту:  
`CityDriveStrategy` (60 км/год) або `HighwayDriveStrategy` (120 км/год).

```typescript
const nav = new Navigator(new CityDriveStrategy());
nav.navigate('City Center');
nav.setStrategy(new HighwayDriveStrategy());
nav.navigate('Airport');
```

#### Observer — `src/behavioral/observer/`
`CarAlarm` сповіщає всіх підписників про події (рух, відкриття дверей).  
Підписників можна додавати та видаляти.

```typescript
alarm.subscribe(owner);
alarm.subscribe(security);
alarm.trigger('Motion detected'); // сповіщає обох
alarm.unsubscribe(security);
alarm.trigger('Door opened');     // сповіщає лише owner
```

---

## Запуск

```bash
npm install
npm run start   # демо всіх патернів
npm test        # unit-тести
```

## Directory Structure

```
├── pz-GOF
│   ├── src
│   │   ├── creational
│   │   │   ├── builder
│   │   │   └── singleton
│   │   ├── structural
│   │   │   ├── adapter
│   │   │   └── decorator
│   │   ├── behavioral
│   │   │   ├── strategy
│   │   │   └── observer
│   ├── examples
│   │   ├── run-all.ts
│   ├── tests
│   │   ├── patterns.spec.ts
│   ├── jest.config.js
│   ├── package.json
│   ├── tsconfig.json
│   ├── README.md
└──
```

## Корисні посилання

[Refactoring Guru — Патерни проєктування](https://refactoring.guru/uk/design-patterns)

[Design Patterns in JavaScript](https://www.patterns.dev/posts/classic-design-patterns/)

[Head First Design Patterns (book)](https://www.oreilly.com/library/view/head-first-design/0596007124/)

[JavaScript Design Patterns — Addy Osmani](https://addyosmani.com/resources/essentialjsdesignpatterns/book/)

[Gang of Four (GoF) Patterns Overview](https://www.digitalocean.com/community/tutorials/gangs-of-four-gof-design-patterns)
