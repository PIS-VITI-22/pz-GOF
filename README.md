Practical lesson pz-GOF
Реалізація GOF патернів проєктування
> У цьому проєкті реалізовано кілька класичних патернів дизайну у TypeScript з прикладами запуску.
Реалізовані патерни
Породжувальні (Creational)
Factory Method — `src/creational/factory-method/DialogFactory.ts`
Singleton — `src/creational/singleton/LoggerSingleton.ts`
Структурні (Structural)
Adapter — `src/structural/adapter/SocketAdapter.ts`
Facade — `src/structural/facade/NotificationFacade.ts`
Поведінкові (Behavioral)
Strategy — `src/behavioral/strategy/CompressionStrategy.ts`
Observer — `src/behavioral/observer/NewsPublisher.ts`
Як запустити
Встановіть залежності:
```bash
npm install
```
Запустіть приклади:
```bash
npm start
```
Або зберіть TypeScript:
```bash
npm run build
```
Що робить кожен патерн
Factory Method
Створює об’єкт `Button` через абстрактну фабрику `Dialog`. Це дозволяє змінювати тип створюваного об’єкта без зміни клієнтського коду.
Singleton
Гарантує, що клас `LoggerSingleton` має лише один екземпляр у додатку, який зберігає історію логів.
Adapter
Адаптує інтерфейс `LegacySocket` до нового інтерфейсу `NetworkClient` без зміни старого коду.
Facade
Надає спрощений інтерфейс для відправки повідомлень через декілька сервісів (`EmailService`, `SMSService`).
Strategy
Дозволяє динамічно змінювати алгоритм стиснення, використовуючи `ZipCompressionStrategy` та `RarCompressionStrategy`.
Observer
Підписники отримують повідомлення від `NewsPublisher`, що демонструє механізм сповіщення багатьох об’єктів.
Структура проєкту
```
├── src
│   ├── creational
│   │   ├── factory-method
│   │   └── singleton
│   ├── structural
│   │   ├── adapter
│   │   └── facade
│   ├── behavioral
│   │   ├── strategy
│   │   └── observer
├── examples
│   └── run-all.ts
├── package.json
├── tsconfig.json
├── .gitignore
```
Висновок
Проєкт реалізує мінімум шість патернів GoF: два породжувальні, два структурні та два поведінкові. Кожен патерн має окрему реалізацію та приклад запуску.
