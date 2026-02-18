/**
 * Singleton патерн забезпечує, що клас має лише один 
 * екземпляр, і надає глобальну точку доступу до нього. 
 * 
 */

export class Database {
  private static instance: Database;
  private constructor(public name: string) {}

  static getInstance(): Database {
    if (!Database.instance) {
      Database.instance = new Database('MainDB');
    }
    return Database.instance;
  }
}

export function singletonDemo() {
  console.log('=== SINGLETON ===');
  const db1 = Database.getInstance();
  const db2 = Database.getInstance();
  console.log(`db1 === db2? ${db1 === db2}`);
  console.log(`db1.name = ${db1.name}`);
}
