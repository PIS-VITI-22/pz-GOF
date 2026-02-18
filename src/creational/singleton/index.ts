// Singleton

class Config {
  private static instance: Config;

  private constructor() {}

  static getInstance(): Config {
    if (!Config.instance) {
      Config.instance = new Config();
    }
    return Config.instance;
  }

  getName() {
    return "GOF Project";
  }
}

export function runSingleton() {
  const a = Config.getInstance();
  const b = Config.getInstance();

  console.log("Same instance:", a === b);
}
