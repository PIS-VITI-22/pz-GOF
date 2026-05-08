# Practical lesson pz-GOF  
# Реалізація GOF патернів проєктування  

> У цьому занятті студенти отримують практичний досвід імплементації класичних патернів проєктування (GoF — Gang of Four).  
> Мета — навчитися застосовувати породжувальні, структурні та поведінкові патерни для покращення архітектури програмних рішень.

## What need to do:
* Ознайомитися з основними групами патернів GoF:
  * Породжувальні (Creational)
  * Структурні (Structural)
  * Поведінкові (Behavioral)
* Реалізувати:
  * **2 породжувальні патерни**
  * **2 структурні патерни**
  * **2 поведінковий патерн**
* Продемонструвати роботу кожного патерна

---

## Предметна область: Система управління транспортом

Всі патерни реалізовані на прикладі системи управління автомобілями та орендою транспорту.

---

## Реалізовані патерни

### Породжувальні (Creational)

#### 1. Builder — `src/creational/builder/`
**Проблема:** створення складного об'єкта `Vehicle` з багатьма полями виглядає громіздко через конструктор.  
**Рішення:** Builder дозволяє покроково налаштовувати об'єкт і отримати готовий результат через `build()`.

```typescript
const car = new VehicleBuilder()
  .setBrand('Toyota')
  .setEngine('2.0L бензин')
  .setColor('чорний')
  .addGPS()
  .build();
```

#### 2. Singleton — `src/creational/singleton/`
**Проблема:** потрібен єдиний менеджер гаражу для всього застосунку.  
**Рішення:** Singleton гарантує, що `GarageManager` існує лише в одному екземплярі.

```typescript
const g1 = GarageManager.getInstance();
const g2 = GarageManager.getInstance();
// g1 === g2 — true
```

---

### Структурні (Structural)

#### 3. Adapter — `src/structural/adapter/`
**Проблема:** старий GPS (`OldGPS`) має метод `buildPath()`, але система очікує `getRoute()`.  
**Рішення:** `GPSAdapter` адаптує старий клас до нового інтерфейсу `INavigator`.

#### 4. Facade — `src/structural/facade/`
**Проблема:** оренда авто потребує виклику трьох різних сервісів: бронювання, страховка, оплата.  
**Рішення:** `CarRentalFacade` об'єднує всі три сервіси в один простий метод `rentCar()`.

---

### Поведінкові (Behavioral)

#### 5. Strategy — `src/behavioral/strategy/`
**Проблема:** розрахунок витрат залежить від типу двигуна, і логіка постійно змінюється.  
**Рішення:** `TripCalculator` приймає стратегію (`PetrolStrategy` або `ElectricStrategy`) і делегує їй розрахунок.

#### 6. Observer — `src/behavioral/observer/`
**Проблема:** кілька компонентів (панель приладів, телефон) мають реагувати на зміну рівня пального.  
**Рішення:** `FuelMonitor` повідомляє всіх підписників при кожній зміні рівня.

---

## Запуск

```bash
npm install
npm start
```

Очікуваний вивід:
```
=== Builder ===
Автомобіль: Toyota
  Двигун: 2.0L бензин
  ...

=== Singleton ===
[Гараж] Додано: Toyota Camry
...

=== Adapter ===
[OldGPS] Маршрут: Київ => Львів

=== Facade ===
--- Оренда: Mercedes C200 ---
...

=== Strategy ===
Бензин, 200 км: $24.00
Електро, 200 км: $2.10

=== Observer ===
[Панель] Рівень пального: 50%
[Панель] Рівень пального: 15%
[Телефон] ⚠ Мало пального! Залишилось: 15%
```

---

## Useful links

[Refactoring Guru — Патерни проєктування](https://refactoring.guru/uk/design-patterns)

[Design Patterns in JavaScript](https://www.patterns.dev/posts/classic-design-patterns/)

[Head First Design Patterns (book)](https://www.oreilly.com/library/view/head-first-design/0596007124/)

[JavaScript Design Patterns — Addy Osmani](https://addyosmani.com/resources/essentialjsdesignpatterns/book/)

[Gang of Four (GoF) Patterns Overview](https://www.digitalocean.com/community/tutorials/gangs-of-four-gof-design-patterns)

[Ти мусиш знати ці патерни проєктування!](https://www.youtube.com/watch?v=Dc6AEjHvpP8)

[abstract-factory-pattern](https://medium.com/@artemkhrenov/abstract-factory-pattern-implementation-in-javascript-7d05c99842b4)
