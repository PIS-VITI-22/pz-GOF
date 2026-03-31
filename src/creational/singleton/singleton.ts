export class Singleton {
  private static instance: Singleton | null = null;
  public value: number;

  private constructor() {
    this.value = Math.random();
  }

  static getInstance(): Singleton {
    
      Singleton.instance = new Singleton(); 
    
    return Singleton.instance;
  }
}