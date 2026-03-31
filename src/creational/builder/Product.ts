export class Product {
  // Список частин, що додаються білдером
  parts: string[] = [];
  // Повертає перелік частин в зручному вигляді
  listParts(): string {
    return this.parts.join(', ');
  }
}