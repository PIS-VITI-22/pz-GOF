import { Builder } from './Builder';

export class Director {
  private builder!: Builder;

  setBuilder(builder: Builder): void {
    this.builder = builder;
  }

  buildMinimal(): void {
    this.builder.reset();
    this.builder.producePartA();
  }

  buildFull(): void {
    this.builder.reset();
    this.builder.producePartA();
    this.builder.producePartB();
  }
}
