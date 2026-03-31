import { BaseDecorator } from './base-decorator';

export class DecoratorB extends BaseDecorator {
  operation(): string {
    return `DecoratorB(${super.operation()})`;
  }
}