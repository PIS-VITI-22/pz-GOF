// Observer — об'єкти підписуються на події і отримують сповіщення

interface IObserver {
  update(event: string, data: string): void;
}

class EventEmitter {
  private observers: IObserver[] = [];

  subscribe(observer: IObserver): void {
    this.observers.push(observer);
  }

  unsubscribe(observer: IObserver): void {
    this.observers = this.observers.filter(o => o !== observer);
  }

  notify(event: string, data: string): void {
    this.observers.forEach(o => o.update(event, data));
  }
}

class EmailObserver implements IObserver {
  update(event: string, data: string): void {
    console.log(`[Email Observer] Подія: ${event} | ${data}`);
  }
}

class LogObserver implements IObserver {
  update(event: string, data: string): void {
    console.log(`[Log Observer] Подія: ${event} | ${data}`);
  }
}

export { IObserver, EventEmitter, EmailObserver, LogObserver };
