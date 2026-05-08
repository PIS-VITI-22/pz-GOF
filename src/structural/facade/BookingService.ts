export class BookingService {
  book(car: string, days: number): void {
    console.log(`[Бронювання] ${car} на ${days} днів`);
  }
}
