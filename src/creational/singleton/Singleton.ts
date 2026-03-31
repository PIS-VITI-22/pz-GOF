export class Singleton {
  private static instance: Singleton | null = null;
  public readonly id: number;

  private constructor() {
    this.id = Math.floor(Math.random() * 10000);
  }

  static getInstance(): Singleton {
    if (!Singleton.instance) Singleton.instance = new Singleton();
    return Singleton.instance;
  }
}
