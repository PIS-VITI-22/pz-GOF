// Facade

class CPU {
  start() {
    console.log("CPU started");
  }
}

class Memory {
  load() {
    console.log("Memory loaded");
  }
}

class HardDrive {
  read() {
    console.log("Hard drive reading data");
  }
}

class ComputerFacade {
  private cpu = new CPU();
  private memory = new Memory();
  private hardDrive = new HardDrive();

  start() {
    this.cpu.start();
    this.memory.load();
    this.hardDrive.read();
    console.log("Computer started successfully 💻");
  }
}

export function runFacade() {
  const computer = new ComputerFacade();
  computer.start();
}
