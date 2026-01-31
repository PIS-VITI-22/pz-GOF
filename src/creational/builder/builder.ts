/**
 * Builder Pattern
 * 
 * Проблема: Створення складного об'єкта з багатьма параметрами конструктора
 * Рішення: Поділяє конструювання об'єкта на окремі кроки через Builder
 */

export interface ComputerSpec {
  cpu?: string;
  gpu?: string;
  ram?: number;
  storage?: number;
  os?: string;
  cooling?: string;
}

export class Computer implements ComputerSpec {
  cpu?: string;
  gpu?: string;
  ram?: number;
  storage?: number;
  os?: string;
  cooling?: string;

  constructor(spec: ComputerSpec) {
    this.cpu = spec.cpu;
    this.gpu = spec.gpu;
    this.ram = spec.ram;
    this.storage = spec.storage;
    this.os = spec.os;
    this.cooling = spec.cooling;
  }

  displayInfo(): void {
    console.log("💻 Конфігурація комп'ютера:");
    console.log(`  CPU: ${this.cpu || "не вказано"}`);
    console.log(`  GPU: ${this.gpu || "не вказано"}`);
    console.log(`  RAM: ${this.ram ? this.ram + " GB" : "не вказано"}`);
    console.log(`  Storage: ${this.storage ? this.storage + " GB" : "не вказано"}`);
    console.log(`  OS: ${this.os || "не вказано"}`);
    console.log(`  Cooling: ${this.cooling || "не вказано"}`);
  }
}

export class ComputerBuilder {
  private spec: ComputerSpec = {};

  setCPU(cpu: string): ComputerBuilder {
    this.spec.cpu = cpu;
    return this;
  }

  setGPU(gpu: string): ComputerBuilder {
    this.spec.gpu = gpu;
    return this;
  }

  setRAM(ram: number): ComputerBuilder {
    this.spec.ram = ram;
    return this;
  }

  setStorage(storage: number): ComputerBuilder {
    this.spec.storage = storage;
    return this;
  }

  setOS(os: string): ComputerBuilder {
    this.spec.os = os;
    return this;
  }

  setCooling(cooling: string): ComputerBuilder {
    this.spec.cooling = cooling;
    return this;
  }

  build(): Computer {
    return new Computer(this.spec);
  }
}

// Director (опціонально)
export class ComputerDirector {
  buildGamingPC(builder: ComputerBuilder): Computer {
    return builder
      .setCPU("Intel i9-13900K")
      .setGPU("RTX 4090")
      .setRAM(64)
      .setStorage(2000)
      .setOS("Windows 11 Pro")
      .setCooling("Liquid Cooling")
      .build();
  }

  buildOfficePC(builder: ComputerBuilder): Computer {
    return builder
      .setCPU("Intel i5-13600K")
      .setGPU("Integrated Graphics")
      .setRAM(16)
      .setStorage(512)
      .setOS("Windows 11")
      .setCooling("Air Cooling")
      .build();
  }

  buildServerPC(builder: ComputerBuilder): Computer {
    return builder
      .setCPU("Intel Xeon Platinum")
      .setGPU("Tesla A100")
      .setRAM(256)
      .setStorage(4000)
      .setOS("Ubuntu 22.04")
      .setCooling("Industrial Cooling")
      .build();
  }
}
