class AuthService {
  login(user: string): string {
    return `Auth: ${user} authenticated`;
  }
}

class InventoryService {
  reserve(product: string): string {
    return `Inventory: ${product} reserved`;
  }
}

class PaymentService {
  pay(amount: number): string {
    return `Payment: ${amount} UAH paid`;
  }
}

class NotificationService {
  notify(user: string): string {
    return `Notification: confirmation sent to ${user}`;
  }
}

class OrderFacade {
  constructor(
    private readonly auth = new AuthService(),
    private readonly inventory = new InventoryService(),
    private readonly payment = new PaymentService(),
    private readonly notification = new NotificationService(),
  ) {}

  placeOrder(user: string, product: string, amount: number): string[] {
    return [
      this.auth.login(user),
      this.inventory.reserve(product),
      this.payment.pay(amount),
      this.notification.notify(user),
      'Facade: order completed successfully',
    ];
  }
}

export function runFacadeDemo(): void {
  console.log('\n=== Structural: Facade ===');
  console.log('Problem: a complex subsystem is hard to use from client code.');
  console.log('Anti-example: client manually coordinates authentication, reservation, payment, and notification.');

  const facade = new OrderFacade();
  for (const step of facade.placeOrder('Dmytro', 'Radio station', 12500)) {
    console.log(step);
  }
  console.log('Improvement: facade gives one simple entry point to a complex subsystem.');
}
