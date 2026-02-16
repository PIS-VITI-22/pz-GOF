// Facade Pattern
// Надає спрощений інтерфейс до складної системи класів

// Складні підсистеми
class DVDPlayer {
  on(): void {
    console.log("📀 DVD Player is ON");
  }

  off(): void {
    console.log("📀 DVD Player is OFF");
  }

  play(movie: string): void {
    console.log(`📀 Playing movie: "${movie}"`);
  }

  stop(): void {
    console.log("📀 DVD Player stopped");
  }
}

class Amplifier {
  on(): void {
    console.log("🔊 Amplifier is ON");
  }

  off(): void {
    console.log("🔊 Amplifier is OFF");
  }

  setVolume(level: number): void {
    console.log(`🔊 Volume set to ${level}`);
  }
}

class Projector {
  on(): void {
    console.log("📽️  Projector is ON");
  }

  off(): void {
    console.log("📽️  Projector is OFF");
  }

  wideScreenMode(): void {
    console.log("📽️  Projector in widescreen mode");
  }
}

class Lights {
  dim(level: number): void {
    console.log(`💡 Lights dimmed to ${level}%`);
  }

  on(): void {
    console.log("💡 Lights are ON");
  }
}

class Screen {
  down(): void {
    console.log("🎬 Screen is DOWN");
  }

  up(): void {
    console.log("🎬 Screen is UP");
  }
}

class PopcornMaker {
  on(): void {
    console.log("🍿 Popcorn maker is ON");
  }

  off(): void {
    console.log("🍿 Popcorn maker is OFF");
  }

  pop(): void {
    console.log("🍿 Popcorn is popping...");
  }
}

// Facade - спрощений інтерфейс
class HomeTheaterFacade {
  constructor(
    private dvd: DVDPlayer,
    private amplifier: Amplifier,
    private projector: Projector,
    private lights: Lights,
    private screen: Screen,
    private popcorn: PopcornMaker
  ) {}

  watchMovie(movie: string): void {
    console.log("\n🎬 Get ready to watch a movie...\n");
    this.popcorn.on();
    this.popcorn.pop();
    this.lights.dim(10);
    this.screen.down();
    this.projector.on();
    this.projector.wideScreenMode();
    this.amplifier.on();
    this.amplifier.setVolume(5);
    this.dvd.on();
    this.dvd.play(movie);
    console.log("\n🎉 Movie is now playing! Enjoy!\n");
  }

  endMovie(): void {
    console.log("\n🛑 Shutting down movie theater...\n");
    this.popcorn.off();
    this.lights.on();
    this.screen.up();
    this.projector.off();
    this.amplifier.off();
    this.dvd.stop();
    this.dvd.off();
    console.log("\n✅ Movie theater is shut down\n");
  }
}

// Демонстрація
export function demoFacade() {
  console.log("\n=== FACADE PATTERN ===");
  console.log("Проблема: Складна система з багатьма компонентами, якими важко керувати\n");

  // Створення підсистем
  const dvd = new DVDPlayer();
  const amplifier = new Amplifier();
  const projector = new Projector();
  const lights = new Lights();
  const screen = new Screen();
  const popcorn = new PopcornMaker();

  // Створення Facade
  const homeTheater = new HomeTheaterFacade(
    dvd,
    amplifier,
    projector,
    lights,
    screen,
    popcorn
  );

  // Простий виклик замість керування кожною підсистемою окремо
  homeTheater.watchMovie("The Matrix");

  // Пауза
  console.log("⏸️  ... enjoying the movie ...\n");

  // Завершення
  homeTheater.endMovie();

  console.log("✅ Facade надає простий інтерфейс до складної системи");
}