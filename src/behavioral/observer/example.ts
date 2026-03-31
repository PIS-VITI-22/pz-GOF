import { ConcreteSubject } from './concrete-subject';
import { ConcreteObserver } from './concrete-observer';

export function runObserverExample(): void {
  console.log('--- Observer ---');
  console.log(description);
  console.log('Приклад: суб\'єкт повідомляє спостерігачів про зміну стану.');
  const subject = new ConcreteSubject();
  const obs1 = new ConcreteObserver('НадійникA');
  const obs2 = new ConcreteObserver('НадійникB');

  console.log('Підписка спостерігачів:');
  subject.attach(obs1);
  subject.attach(obs2);

  console.log('Зміна стану суб\'єкта (усі отримують повідомлення):');
  subject.businessLogic();

  console.log('Відписка одного спостерігача:');
  subject.detach(obs2);
  console.log('Знову зміна стану (тільки підписаний отримує):');
  subject.businessLogic();
  console.log('Патерн забезпечує розв\'язку між суб\'єктом та спостерігачами.');
}

export const description = 'Observer: повідомляє залежні об\'єкти про зміни стану.';