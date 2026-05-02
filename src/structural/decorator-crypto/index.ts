/**
 * Патерн: Decorator
 * Проблема: Потрібно вміти читати/писати дані, але іноді їх треба попередньо шифрувати, іноді стискати (ZIP), а іноді робити і те, і інше.
 * Анти-приклад: Створення класів `EncryptedDataSource`, `CompressedDataSource`, `EncryptedAndCompressedDataSource`.
 */

interface DataSource {
    writeData(data: string): void;
    readData(): string;
}

class FileDataSource implements DataSource {
    private storage: string = "";

    writeData(data: string): void { this.storage = data; console.log(`[Файл] Записано: ${data}`); }
    readData(): string { return this.storage; }
}

abstract class DataSourceDecorator implements DataSource {
    constructor(protected wrappee: DataSource) {}
    writeData(data: string): void { this.wrappee.writeData(data); }
    readData(): string { return this.wrappee.readData(); }
}

class EncryptionDecorator extends DataSourceDecorator {
    writeData(data: string): void {
        const encrypted = `ШИФР(${data})`;
        console.log(`[Декоратор] Дані зашифровано.`);
        super.writeData(encrypted);
    }
    readData(): string {
        const data = super.readData();
        return data.replace("ШИФР(", "").replace(")", ""); // Проста імітація розшифровки
    }
}

class CompressionDecorator extends DataSourceDecorator {
    writeData(data: string): void {
        const compressed = `ZIP[${data}]`;
        console.log(`[Декоратор] Дані стиснуто.`);
        super.writeData(compressed);
    }
}

export function testDecoratorCrypto() {
    console.log("--- Decorator (Crypto & Compression) ---");
    const plainData = "Секретний пароль";
    let source: DataSource = new FileDataSource();

    // Огортаємо файл у шифрувальник, а потім у архіватор
    source = new EncryptionDecorator(source);
    source = new CompressionDecorator(source);

    source.writeData(plainData);
    console.log("");
}