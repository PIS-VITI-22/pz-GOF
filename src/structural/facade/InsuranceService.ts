export class InsuranceService {
  activate(car: string): void {
    console.log(`[Страховка] Оформлено для: ${car}`);
  }
}
