// Файл: src/structural/facade/HomeTheaterFacade.ts

class Amplifier {
    on() { console.log("Amp on"); }
    setVolume(level: number) { console.log(`Amp volume set to ${level}`); }
}

class Projector {
    on() { console.log("Projector on"); }
    wideScreenMode() { console.log("Projector in widescreen mode"); }
}

class Lights {
    dim(level: number) { console.log(`Lights dimmed to ${level}%`); }
}

// Перевірте слово export
export class HomeTheaterFacade {
    private amp: Amplifier;
    private projector: Projector;
    private lights: Lights;

    constructor() {
        this.amp = new Amplifier();
        this.projector = new Projector();
        this.lights = new Lights();
    }

    public watchMovie(movie: string): void {
        console.log(`Get ready to watch "${movie}"...`);
        this.lights.dim(10);
        this.projector.on();
        this.projector.wideScreenMode();
        this.amp.on();
        this.amp.setVolume(5);
        console.log("Movie started.");
    }
}