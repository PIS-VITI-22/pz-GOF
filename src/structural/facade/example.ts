import { Facade } from './facade';

export function runFacadeExample(): void {
  console.log('--- Facade ---');
  console.log(description);
  console.log('Приклад: простий інтерфейс до складної підсистеми.');
  const facade = new Facade();
  console.log('Результат через фасад:', facade.operation());
  console.log('Патерн приховує складність взаємодії з підсистемами.');
}

export const description = 'Facade: спрощує складні підсистеми через єдиний інтерфейс.';

runFacadeExample();