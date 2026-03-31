import { Singleton } from './singleton';

export function runSingletonExample(): void {
  console.log('--- Singleton ---');
  console.log(description);
  console.log('Приклад: отримання єдиного екземпляра класу.');
  const a = Singleton.getInstance();
  const b = Singleton.getInstance();
  console.log(`Чи той самий екземпляр: ${a === b}`);
  console.log(`Значення a: ${a.value}`);
  console.log(`Значення b: ${b.value}`);
  console.log('Патерн гарантує, що клас має тільки один екземпляр.');
}

export const description = 'Singleton: гарантує один екземпляр класу та глобальну точку доступу.';

runSingletonExample();