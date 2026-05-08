export class PaymentService {
  charge(amount: number): void {
    console.log(`[Оплата] Списано $${amount}`);
  }
}
