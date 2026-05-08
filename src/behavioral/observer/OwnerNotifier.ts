import { IObserver } from './IObserver';

export class OwnerNotifier implements IObserver {
  constructor(private ownerName: string) {}

  update(event: string): void {
    console.log(`[OwnerNotifier] ${this.ownerName} received alert: ${event}`);
  }
}
