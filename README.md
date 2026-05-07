# Practical lesson pz-GOF
# Реалізація GOF патернів проєктування

> Реалізація 7 класичних патернів проєктування Gang of Four на TypeScript.

---

## Структура проєкту

```
├── pz-GOF
│   ├── src
│   │   ├── creational
│   │   │   ├── factory-method   # Factory Method
│   │   │   ├── builder          # Builder
│   │   │   └── singleton        # Singleton
│   │   ├── structural
│   │   │   ├── adapter          # Adapter
│   │   │   ├── facade           # Facade
│   │   │   └── decorator        # Decorator
│   │   ├── behavioral
│   │   │   ├── strategy         # Strategy
│   │   │   └── observer         # Observer
│   ├── examples
│   │   └── run-all.ts
│   ├── package.json
│   └── README.md
```

---

## Реалізовані патерни

### Породжувальні (Creational)

| Патерн | Опис | Приклад |
|---|---|---|
| **Factory Method** | Абстрактний метод створення об'єктів, підкласи вирішують який клас | Email/SMS відправники |
| **Builder** | Покрокова побудова складного об'єкта | Конструктор піци |
| **Singleton** | Єдиний екземпляр класу | AppLogger |

### Структурні (Structural)

| Патерн | Опис | Приклад |
|---|---|---|
| **Adapter** | Несумісні інтерфейси працюють разом | LegacyLogger → ILogger |
| **Facade** | Спрощений інтерфейс до підсистеми | ComputerFacade (CPU+Memory+Disk) |
| **Decorator** | Додає поведінку без зміни класу | Кава з молоком, цукром, ваніллю |

### Поведінкові (Behavioral)

| Патерн | Опис | Приклад |
|---|---|---|
| **Strategy** | Змінює алгоритм під час виконання | Cash/Card/Crypto оплата |
| **Observer** | Підписка на події | EventEmitter → Email/Log |

---

## Як запустити

```bash
npm install
npm start
```

### Очікуваний вивід

```
=== Factory Method ===
[Email] Ваше замовлення підтверджено
[SMS] Код підтвердження: 1234

=== Builder ===
[Pizza] Large | Thin | Tomato | Cheese, Mushrooms

=== Singleton ===
[LOG] Застосунок запущено
[LOG] Користувач увійшов
logger1 === logger2: true

=== Adapter ===
[Legacy][INFO] Повідомлення через адаптер

=== Facade ===
[Computer] Starting...
  CPU: started
  Memory: loaded
  Disk: reading data
[Computer] Ready!

=== Decorator ===
Кава + молоко + цукор + ваніль => $36

=== Strategy ===
[Cash] Оплата готівкою: $100
[Card] Оплата карткою: $200
[Crypto] Оплата криптовалютою: $350

=== Observer ===
[Email Observer] Подія: order.created | Замовлення #42
[Log Observer] Подія: order.created | Замовлення #42
[Log Observer] Подія: order.shipped | Замовлення #42 відправлено
```

---

## Висновки

- **Factory Method** — зручний коли є кілька варіантів об'єктів одного типу
- **Builder** — ідеальний для об'єктів з багатьма необов'язковими параметрами
- **Singleton** — корисний для глобальних сервісів (логер, конфіг)
- **Adapter** — рятує коли потрібно інтегрувати сторонні бібліотеки
- **Facade** — спрощує роботу зі складними підсистемами
- **Decorator** — гнучка альтернатива наслідуванню
- **Strategy** — легко замінювати алгоритми без зміни клієнтського коду
- **Observer** — основа для event-driven архітектури

---

## Useful links

[Refactoring Guru — Патерни проєктування](https://refactoring.guru/uk/design-patterns)
