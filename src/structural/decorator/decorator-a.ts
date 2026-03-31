import { BaseDecorator } from './base-decorator';

export class DecoratorA extends BaseDecorator {
  operation(): string {
    return `DecoratorA(${super.operation()})`;
  }
}