// Command Pattern
// Перетворює запит на об'єкт, що дозволяє параметризувати клієнтів з різними запитами,
// ставити запити в чергу та підтримувати відміну операцій

// Інтерфейс команди
interface Command {
  execute(): void;
  undo(): void;
}

// Приймач - Світло
class Light {
  constructor(private location: string) {}

  on(): void {
    console.log(`💡 ${this.location} light is ON`);
  }

  off(): void {
    console.log(`💡 ${this.location} light is OFF`);
  }
}

// Приймач - Вентилятор
class Fan {
  private speed: number = 0;

  constructor(private location: string) {}

  high(): void {
    this.speed = 3;
    console.log(`🌀 ${this.location} fan is on HIGH speed`);
  }

  medium(): void {
    this.speed = 2;
    console.log(`🌀 ${this.location} fan is on MEDIUM speed`);
  }

  low(): void {
    this.speed = 1;
    console.log(`🌀 ${this.location} fan is on LOW speed`);
  }

  off(): void {
    this.speed = 0;
    console.log(`🌀 ${this.location} fan is OFF`);
  }

  getSpeed(): number {
    return this.speed;
  }
}

// Конкретні команди для світла
class LightOnCommand implements Command {
  constructor(private light: Light) {}

  execute(): void {
    this.light.on();
  }

  undo(): void {
    this.light.off();
  }
}

class LightOffCommand implements Command {
  constructor(private light: Light) {}

  execute(): void {
    this.light.off();
  }

  undo(): void {
    this.light.on();
  }
}

// Конкретні команди для вентилятора
class FanHighCommand implements Command {
  private prevSpeed: number = 0;

  constructor(private fan: Fan) {}

  execute(): void {
    this.prevSpeed = this.fan.getSpeed();
    this.fan.high();
  }

  undo(): void {
    if (this.prevSpeed === 3) {
      this.fan.high();
    } else if (this.prevSpeed === 2) {
      this.fan.medium();
    } else if (this.prevSpeed === 1) {
      this.fan.low();
    } else {
      this.fan.off();
    }
  }
}

class FanOffCommand implements Command {
  private prevSpeed: number = 0;

  constructor(private fan: Fan) {}

  execute(): void {
    this.prevSpeed = this.fan.getSpeed();
    this.fan.off();
  }

  undo(): void {
    if (this.prevSpeed === 3) {
      this.fan.high();
    } else if (this.prevSpeed === 2) {
      this.fan.medium();
    } else if (this.prevSpeed === 1) {
      this.fan.low();
    } else {
      this.fan.off();
    }
  }
}

// Порожня команда (Null Object Pattern)
class NoCommand implements Command {
  execute(): void {}
  undo(): void {}
}

// Інвокер - Пульт керування
class RemoteControl {
  private commands: Command[] = [];
  private undoCommand: Command = new NoCommand();

  setCommand(slot: number, command: Command): void {
    this.commands[slot] = command;
  }

  pressButton(slot: number): void {
    if (this.commands[slot]) {
      this.commands[slot].execute();
      this.undoCommand = this.commands[slot];
    }
  }

  pressUndo(): void {
    this.undoCommand.undo();
  }
}

// Демонстрація
export function demoCommand() {
  console.log("\n=== COMMAND PATTERN ===");
  console.log("Проблема: Потрібно інкапсулювати запити як об'єкти та підтримувати undo\n");

  // Створення приймачів
  const livingRoomLight = new Light("Living Room");
  const kitchenLight = new Light("Kitchen");
  const bedroomFan = new Fan("Bedroom");

  // Створення команд
  const livingRoomLightOn = new LightOnCommand(livingRoomLight);
  const livingRoomLightOff = new LightOffCommand(livingRoomLight);
  const kitchenLightOn = new LightOnCommand(kitchenLight);
  const kitchenLightOff = new LightOffCommand(kitchenLight);
  const bedroomFanHigh = new FanHighCommand(bedroomFan);
  const bedroomFanOff = new FanOffCommand(bedroomFan);

  // Створення пульта
  const remote = new RemoteControl();

  // Налаштування кнопок
  remote.setCommand(0, livingRoomLightOn);
  remote.setCommand(1, livingRoomLightOff);
  remote.setCommand(2, kitchenLightOn);
  remote.setCommand(3, kitchenLightOff);
  remote.setCommand(4, bedroomFanHigh);
  remote.setCommand(5, bedroomFanOff);

  // Використання пульта
  console.log("🎮 Using remote control:\n");

  console.log("Button 0:");
  remote.pressButton(0); // Living room light ON

  console.log("\nButton 2:");
  remote.pressButton(2); // Kitchen light ON

  console.log("\nButton 4:");
  remote.pressButton(4); // Bedroom fan HIGH

  console.log("\n⏮️  Undo last command:");
  remote.pressUndo(); // Undo fan HIGH

  console.log("\nButton 5:");
  remote.pressButton(5); // Bedroom fan OFF

  console.log("\nButton 1:");
  remote.pressButton(1); // Living room light OFF

  console.log("\n⏮️  Undo last command:");
  remote.pressUndo(); // Undo light OFF

  console.log("\n✅ Command дозволяє інкапсулювати запити та підтримувати undo/redo");
}