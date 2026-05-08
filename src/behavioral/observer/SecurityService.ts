import { IObserver } from './IObserver';

export class SecurityService implements IObserver {
  update(event: string): void {
    console.log(`[SecurityService] Logging security event: ${event}`);
  }
}
