export class LegacySocket {
    open(host: string, port: number): string {
        return `Connected to ${host}:${port} via LegacySocket`;
    }
}

export interface NetworkClient {
    connect(address: string): string;
}

export class SocketAdapter implements NetworkClient {
    constructor(private legacySocket: LegacySocket) { }

    connect(address: string): string {
        const [host, portString] = address.split(':');
        const port = Number(portString);
        return this.legacySocket.open(host, port);
    }
}

export function runAdapterDemo(): void {
    const legacySocket = new LegacySocket();
    const client = new SocketAdapter(legacySocket);
    console.log(client.connect('localhost:8080'));
}
