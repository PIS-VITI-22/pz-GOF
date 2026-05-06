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

export class ComputerFacade {
  private cpu = new CPU();
  private memory = new Memory();

  startComputer() {
    this.cpu.start();
    this.memory.load();
    console.log("Computer started");
  }
}