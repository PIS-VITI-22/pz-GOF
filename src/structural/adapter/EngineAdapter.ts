import { IEngine } from './IEngine';
import { OldEngine } from './OldEngine';

export class EngineAdapter implements IEngine {
  private oldEngine: OldEngine;

  constructor() {
    this.oldEngine = new OldEngine();
  }

  start(): void {
    this.oldEngine.startOldWay();
  }

  stop(): void {
    this.oldEngine.stopOldWay();
  }
}
