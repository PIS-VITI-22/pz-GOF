interface Notifier {
  send(message: string): void;
}

class BaseNotifier implements Notifier {
  send(message: string): void {
    console.log(`Base: ${message}`);
  }
}

abstract class NotifierDecorator implements Notifier {
  protected wrappee: Notifier;

  constructor(wrappee: Notifier) {
    this.wrappee = wrappee;
  }

  send(message: string): void {
    this.wrappee.send(message);
  }
}

class SMSDecorator extends NotifierDecorator {
  override send(message: string): void {
    super.send(message);
    console.log(`SMS: ${message} 📱`);
  }
}

class EmailDecorator extends NotifierDecorator {
  override send(message: string): void {
    super.send(message);
    console.log(`Email: ${message} ✉️`);
  }
}

export function demoDecorator(): void {
  console.log("== Decorator ==");

  // Anti-example: купа підкласів під комбінації (Base+SMS, Base+Email, Base+SMS+Email...)
  const base: Notifier = new BaseNotifier();
  base.send("Hello");

  const sms = new SMSDecorator(new BaseNotifier());
  sms.send("Order created");

  const smsAndEmail = new EmailDecorator(new SMSDecorator(new BaseNotifier()));
  smsAndEmail.send("Order shipped");

  console.log("Problem: комбінації функцій. Solution: декоратори (композиція).");
}
