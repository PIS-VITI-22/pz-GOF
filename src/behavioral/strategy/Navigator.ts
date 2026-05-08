import { IDriveStrategy } from './IDriveStrategy';

export class Navigator {
  private strategy: IDriveStrategy;

  constructor(strategy: IDriveStrategy) {
    this.strategy = strategy;
  }

  setStrategy(strategy: IDriveStrategy): void {
    this.strategy = strategy;
  }

  navigate(destination: string): void {
    this.strategy.drive(destination);
  }
}
