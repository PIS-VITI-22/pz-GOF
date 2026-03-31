export class Product {
  parts: string[] = [];

  listParts(): string {
    return `Product parts: ${this.parts.join(', ')}`;
  }
}