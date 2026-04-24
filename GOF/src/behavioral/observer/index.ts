// Observer: підписники отримують події без жорстких залежностей.

interface Observer {
  update(event: string): void;
}

class EventManager {
  private observers = new Set<Observer>();

  subscribe(o: Observer): void {
    this.observers.add(o);
  }
  unsubscribe(o: Observer): void {
    this.observers.delete(o);
  }
  notify(event: string): void {
    for (const o of this.observers) o.update(event);
  }
}

class Store {
  public events = new EventManager();

  placeOrder(orderId: string): void {
    console.log(`Store: order placed #${orderId}`);
    this.events.notify(`ORDER_PLACED:${orderId}`);
  }
}

class EmailService implements Observer {
  update(event: string): void {
    console.log(`EmailService: ${event}`);
  }
}

class AnalyticsService implements Observer {
  update(event: string): void {
    console.log(`Analytics: ${event}`);
  }
}

export function demoObserver(): void {
  console.log("== Observer ==");

  const store = new Store();
  const email = new EmailService();
  const analytics = new AnalyticsService();

  store.events.subscribe(email);
  store.events.subscribe(analytics);

  store.placeOrder("A-100");

  store.events.unsubscribe(email);
  store.placeOrder("A-101");

  console.log("Problem: жорсткі виклики сервісів. Solution: підписка/сповіщення.");
}
