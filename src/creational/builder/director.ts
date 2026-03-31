import { Builder } from './builder';

export class Director {
  private builder: Builder;

  constructor(builder: Builder) {
    this.builder = builder;
  }

  buildMinimalViableProduct(): void {
    this.builder.reset();
    this.builder.producePartA();
  }

  buildFullFeaturedProduct(): void {
    this.builder.reset();
    this.builder.producePartA();
    this.builder.producePartB();
    this.builder.producePartC();
    this.builder.producePartF();
  }

  buildSuperProduct(): void {
    this.builder.reset();
    this.builder.producePartA();
    this.builder.producePartB();
    this.builder.producePartC();
    this.builder.producePartD();
    this.builder.producePartF();
  }
}