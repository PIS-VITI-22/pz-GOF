interface Transport {
    deliver(): void;
}

class Truck implements Transport {
    deliver(): void { console.log("Truck delivery"); }
}

class Ship implements Transport {
    deliver(): void { console.log("Ship delivery"); }
}

// ВАЖЛИВО: слово export
export abstract class Logistics {
    public abstract createTransport(): Transport;

    public planDelivery(): void {
        const transport = this.createTransport();
        transport.deliver();
    }
}

// ВАЖЛИВО: слово export
export class RoadLogistics extends Logistics {
    public createTransport(): Transport { return new Truck(); }
}

// ВАЖЛИВО: слово export
export class SeaLogistics extends Logistics {
    public createTransport(): Transport { return new Ship(); }
}

export class Logger {
    private static instance: Logger;
    private logs: string[] = [];

    private constructor() { }

    public static getInstance(): Logger {
        if (!Logger.instance) {
            Logger.instance = new Logger();
        }
        return Logger.instance;
    }

    public log(message: string): void {
        const timestamp = new Date().toISOString();
        this.logs.push(`[${timestamp}] ${message}`);
        console.log(`LOGGER: ${message}`);
    }
}
