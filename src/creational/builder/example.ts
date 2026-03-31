import { ConcreteBuilder } from './concrete-builder';
import { Director } from './director';

export function runBuilderExample(): void {
  console.log('--- Builder ---');
  console.log(description);
  console.log('Приклад: директор керує побудовою продукту через builder.');
  const builder = new ConcreteBuilder();
  const director = new Director(builder);

  console.log('Мінімальний продукт:');
  director.buildMinimalViableProduct();
  const p1 = builder.getProduct();
  console.log(p1.listParts());

  console.log('Повний продукт:');
  director.buildFullFeaturedProduct();
  const p2 = builder.getProduct();
  console.log(p2.listParts());

  console.log('Супер-продукт (з PartD):');
  director.buildSuperProduct();
  const p3 = builder.getProduct();
  console.log(p3.listParts());

  console.log('Патерн дозволяє створювати складні об\'єкти поетапно.');
}

export const description = 'Builder: розділяє конструювання складного об\'єкта від його представлення.';

runBuilderExample();