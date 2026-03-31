import { Strategy } from './strategy';

export class ProcentegStrategy implements Strategy {
  execute(a: number, b: number): number {
    return (a / 100) * b; 
  }
}
