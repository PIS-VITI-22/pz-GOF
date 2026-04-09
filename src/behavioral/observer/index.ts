interface Observer {
  update(message: string): void;
}

class Dispatcher {
  private observers: Observer[] = [];

  subscribe(observer: Observer): void {
    this.observers.push(observer);
  }

  unsubscribe(observer: Observer): void {
    this.observers = this.observers.filter((item) => item !== observer);
  }

  notify(message: string): void {
    for (const observer of this.observers) {
      observer.update(message);
    }
  }
}

class OfficerDisplay implements Observer {
  constructor(private readonly name: string) {}

  update(message: string): void {
    console.log(`${this.name} received alert: ${message}`);
  }
}

export function runObserverDemo(): void {
  console.log('\n=== Behavioral: Observer ===');
  console.log('Problem: many objects need to react to one event without tight coupling.');
  console.log('Anti-example: sender directly calls each dependent object and knows all of them.');

  const dispatcher = new Dispatcher();
  const commander = new OfficerDisplay('Commander');
  const dutyOfficer = new OfficerDisplay('Duty officer');

  dispatcher.subscribe(commander);
  dispatcher.subscribe(dutyOfficer);

  dispatcher.notify('Communication channel switched to резервний режим');
  console.log('Improvement: publisher and subscribers are loosely coupled.');
}
