# Practical Lesson: pz-GOF  
# Реалізація GOF патернів проєктування  

> У цьому занятті реалізовані класичні патерни проєктування (GoF — Gang of Four) мовою TypeScript.  
> Проєкт демонструє практичне застосування породжувальних, структурних та поведінкових патернів для покращення архітектури програмних рішень.

## 📋 Структура проєкту

```
pz-GOF/
├── src/
│   ├── creational/          # Породжувальні патерни
│   │   ├── factory-method/  # Factory Method
│   │   └── builder/         # Builder
│   ├── structural/          # Структурні патерни
│   │   ├── adapter/         # Adapter
│   │   └── facade/          # Facade
│   ├── behavioral/          # Поведінкові патерни
│   │   └── strategy/        # Strategy
│   └── examples/
│       └── run-all.ts       # Демонстрація всіх патернів
├── package.json
├── tsconfig.json
└── README.md
```

## 🚀 Встановлення та запуск

### Встановлення залежностей
```bash
npm install
```

### Запуск демонстрації
```bash
npm run dev
```

### Компіляція TypeScript
```bash
npm run build
```

### Запуск скомпільованого коду
```bash
npm start
```

## 📚 Реалізовані патерни

### 🔧 ПОРОДЖУВАЛЬНІ ПАТЕРНИ

#### 1. **Factory Method** 
**Файл:** `src/creational/factory-method/factory-method.ts`

**Проблема:** Код потребує створення різних об'єктів, але не знає їх конкретні типи заздалегідь.

**Рішення:** Factory Method делегує створення об'єктів спеціалізованим методам у підклассах.

**Приклад:**
```typescript
// Замість цього:
let transport: Transport;
if (type === 'road') {
  transport = new Truck();
} else if (type === 'sea') {
  transport = new Ship();
}

// Використовуємо:
const logistics: LogisticsCompany = new RoadLogistics();
logistics.planDelivery(); // Автоматично створює Truck
```

**Переваги:**
- ✅ Подальша розширюваність (легко додати новий транспорт)
- ✅ Скорочення conditional-логіки
- ✅ Слідування принципам S.O.L.I.D

---

#### 2. **Builder**
**Файл:** `src/creational/builder/builder.ts`

**Проблема:** Конструктор об'єкта має багато параметрів, деякі з яких опціональні.

**Рішення:** Builder розбиває конструювання складного об'єкта на окремі кроки.

**Приклад:**
```typescript
// Замість:
const pc = new Computer("Intel i9", "RTX 4090", 64, 2000, "Windows 11", "Liquid");

// Використовуємо:
const pc = new ComputerBuilder()
  .setCPU("Intel i9")
  .setGPU("RTX 4090")
  .setRAM(64)
  .setStorage(2000)
  .build();
```

**Переваги:**
- ✅ Порядок параметрів не має значення
- ✅ Можна опустити опціональні параметри
- ✅ Код читається як опис конфігурації

---

### 🏛️ СТРУКТУРНІ ПАТЕРНИ

#### 3. **Adapter**
**Файл:** `src/structural/adapter/adapter.ts`

**Проблема:** Старий клас має інший інтерфейс, ніж новий код очікує.

**Рішення:** Adapter перетворює інтерфейс одного класу в інтерфейс іншого.

**Приклад:**
```typescript
// Старий плеєр має: playMP3(file)
// Новий плеєр очікує: play(format, file)

const adapter = new MediaPlayerAdapter();
adapter.play("mp3", "song.mp3");      // ✅ Працює через адаптер
adapter.play("mp4", "video.mp4");     // ✅ Також працює з новими форматами
```

**Переваги:**
- ✅ Сумісність без змін старого кода
- ✅ Багаторазове використання legacy-кода
- ✅ Розділення відповідальності

---

#### 4. **Facade**
**Файл:** `src/structural/facade/facade.ts`

**Проблема:** Складна система з багатьма компонентами, кожен потребує окремого налаштування.

**Рішення:** Facade надає простий інтерфейс до складної підсистеми.

**Приклад:**
```typescript
// Замість:
db.connect();
cache.set(key, null);
auth.authenticate(user, pwd);
db.query(sql);
cache.set(key, data);
db.disconnect();

// Використовуємо:
const facade = new ApplicationFacade();
const data = facade.getUserData(userId, user, pwd); // Один виклик!
```

**Переваги:**
- ✅ Простіший API для клієнтів
- ✅ Менша залежність від змін внутрішніх компонентів
- ✅ Легший в використанні для нових розробників

---

### 🎭 ПОВЕДІНКОВІ ПАТЕРНИ

#### 5. **Strategy**
**Файл:** `src/behavioral/strategy/strategy.ts`

**Проблема:** Об'єкт має виконувати дії по-різному залежно від умов, що змінюються під час виконання.

**Рішення:** Strategy інкапсулює альтернативні алгоритми та робить їх взаємозамінними.

**Приклад:**
```typescript
// Замість великого if-else:
if (paymentType === 'card') { /* ... */ }
else if (paymentType === 'paypal') { /* ... */ }
else if (paymentType === 'crypto') { /* ... */ }

// Використовуємо:
const cart = new ShoppingCart();
cart.setPaymentStrategy(new CreditCardPayment("1234-5678-9012-3456", "John"));
cart.checkout();

// Легко змінити стратегію:
cart.setPaymentStrategy(new PayPalPayment("john@example.com"));
cart.checkout();
```

**Переваги:**
- ✅ Легко додавати нові алгоритми
- ✅ Рішення про вибір алгоритму приймається під час виконання
- ✅ Код відповідає принципу Open/Closed

---

## 📊 Порівняння: До і після

### Без патернів (Монолітна розробка)

```typescript
// ❌ Складний код, багато повторень, слабка розширюваність

function createTransport(type: string) {
  if (type === 'road') {
    return new Truck();
  } else if (type === 'sea') {
    return new Ship();
  } else if (type === 'air') {
    return new Plane();
  }
  // Що якщо додати новий тип? Модифікуємо цей файл!
}

function checkout(cart, paymentType, cardNum, email, crypto) {
  if (paymentType === 'card') {
    // Оплата карткою
  } else if (paymentType === 'paypal') {
    // Оплата PayPal
  } else if (paymentType === 'crypto') {
    // Оплата криптовалютою
  }
  // Кожен раз додаємо нову гілку if-else
}
```

### З патернами (SOLID архітектура)

```typescript
// ✅ Чистий код, легко розширюється, добре структурований

// Factory Method вирішує проблему створення об'єктів
const logistics: LogisticsCompany = new RoadLogistics();
logistics.planDelivery();

// Strategy вирішує проблему вибору алгоритму
cart.setPaymentStrategy(new CreditCardPayment("1234-5678-9012-3456", "John"));
cart.checkout();

// Додавання нового транспорту:
class RailLogistics extends LogisticsCompany {
  createTransport(): Transport {
    return new Train(); // Просто створюємо новий клас
  }
}

// Додавання нової стратегії оплати:
class ApplePayPayment implements PaymentStrategy {
  pay(amount: number): void { /* ... */ }
}
```

---

## 🔍 Висновки

### Коли використовувати кожен патерн

| Патерн | Коли використовувати | Приклад |
|--------|---------------------|---------|
| **Factory Method** | Багато варіантів об'єктів однієї ієрархії | Різні типи документів |
| **Builder** | Складна конфігурація об'єкта | Побудова конфігурацій ПК |
| **Adapter** | Інтеграція несумісних інтерфейсів | Підтримка старих бібліотек |
| **Facade** | Спрощення складної підсистеми | ORM для баз даних |
| **Strategy** | Вибір алгоритму під час виконання | Методи оплати, сортування |

### Основні переваги застосування GOF патернів

✅ **Повторне використання коду** - Тестовані, перевірені рішення  
✅ **Простота розширення** - Легко додавати нову функціональність  
✅ **Читаємість коду** - Дизайн очевидний для інших розробників  
✅ **Гнучкість архітектури** - Менше залежностей між компонентами  
✅ **SOLID принципи** - Паралелізм з чистою архітектурою  

---

## 📖 Корисні посилання

- [Refactoring Guru — Патерни проєктування](https://refactoring.guru/uk/design-patterns)
- [Design Patterns in JavaScript](https://www.patterns.dev/posts/classic-design-patterns/)
- [Head First Design Patterns (book)](https://www.oreilly.com/library/view/head-first-design/0596007124/)
- [JavaScript Design Patterns — Addy Osmani](https://addyosmani.com/resources/essentialjsdesignpatterns/book/)
- [Gang of Four (GoF) Patterns Overview](https://www.digitalocean.com/community/tutorials/gangs-of-four-gof-design-patterns)

---

## 📝 Додаткова інформація

**Мова програмування:** TypeScript  
**Версія Node.js:** 14+  
**Залежності:** @types/node, typescript, ts-node  

**Автор:** Марія Дмитренко  
**Дата:** 2026
