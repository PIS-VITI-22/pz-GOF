export interface CompressionStrategy {
    compress(data: string): string;
}

export class ZipCompressionStrategy implements CompressionStrategy {
    compress(data: string): string {
        return `ZIP compressed: ${data}`;
    }
}

export class RarCompressionStrategy implements CompressionStrategy {
    compress(data: string): string {
        return `RAR compressed: ${data}`;
    }
}

export class CompressionContext {
    constructor(private strategy: CompressionStrategy) { }

    setStrategy(strategy: CompressionStrategy): void {
        this.strategy = strategy;
    }

    compress(data: string): string {
        return this.strategy.compress(data);
    }
}

export function runStrategyDemo(): void {
    const context = new CompressionContext(new ZipCompressionStrategy());
    console.log(context.compress('example.txt'));
    context.setStrategy(new RarCompressionStrategy());
    console.log(context.compress('example.txt'));
}
