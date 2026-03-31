import { Strategy } from './strategy';

export class DilennyaStrategy implements Strategy {
  execute(a: number, b: number): number {
    return a % b;
  }
}