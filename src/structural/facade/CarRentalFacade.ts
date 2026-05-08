import { BookingService } from './BookingService';
import { PaymentService } from './PaymentService';
import { InsuranceService } from './InsuranceService';

// Facade — спрощений інтерфейс для оренди авто
export class CarRentalFacade {
  private booking = new BookingService();
  private payment = new PaymentService();
  private insurance = new InsuranceService();

  rentCar(car: string, days: number, pricePerDay: number): void {
    console.log(`\n--- Оренда: ${car} ---`);
    this.booking.book(car, days);
    this.insurance.activate(car);
    this.payment.charge(days * pricePerDay);
    console.log(`--- Готово ---`);
  }
}
