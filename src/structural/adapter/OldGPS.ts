// Старий GPS з несумісним інтерфейсом
export class OldGPS {
  buildPath(start: string, end: string): string {
    return `[OldGPS] Маршрут: ${start} => ${end}`;
  }
}
