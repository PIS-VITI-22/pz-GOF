/**
 * Фабричний метод - дозволяє створювати об'єкти, не вказуючи конкретного
 * класу об'єкта, який буде створений.
 */

interface Notification {
  send(message: string): string;
}

class EmailNotification implements Notification {
  send(message: string) { return `EMAIL: ${message}`; }
}

class SmsNotification implements Notification {
  send(message: string) { return `SMS: ${message}`; }
}

export function createNotification(type: 'email' | 'sms'): Notification {
  if (type === 'email') return new EmailNotification();
  return new SmsNotification();
}

export function factoryDemo() {
  console.log('\n=== FACTORY METHOD ===');
  const email = createNotification('email');
  const sms = createNotification('sms');
  console.log(email.send('Hello!'));
  console.log(sms.send('Hello!'));
}
