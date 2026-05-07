// Facade — спрощений інтерфейс до складної підсистеми

class CPU {
  start(): void { console.log('  CPU: started'); }
}

class Memory {
  load(): void { console.log('  Memory: loaded'); }
}

class Disk {
  read(): void { console.log('  Disk: reading data'); }
}

// Фасад — клієнт викликає тільки один метод
class ComputerFacade {
  private cpu = new CPU();
  private memory = new Memory();
  private disk = new Disk();

  turnOn(): void {
    console.log('[Computer] Starting...');
    this.cpu.start();
    this.memory.load();
    this.disk.read();
    console.log('[Computer] Ready!');
  }
}

export { ComputerFacade };
