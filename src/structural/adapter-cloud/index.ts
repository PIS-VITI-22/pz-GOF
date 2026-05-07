/**
 * Патерн: Adapter
 * Проблема: Проєкт використовував локальне збереження файлів, а тепер потрібно перейти на Amazon S3, який має зовсім інші назви методів.
 * Анти-приклад: Переписування всієї бізнес-логіки проєкту під методи Amazon S3.
 */

// Цільовий інтерфейс нашого додатку
interface FileStorage {
    saveFile(name: string, data: string): void;
}

// Стороння бібліотека Amazon S3 (несумісний інтерфейс)
class AmazonS3 {
    uploadObject(bucketName: string, objectKey: string, content: string): void {
        console.log(`[AWS S3] Завантажено об'єкт '${objectKey}' у бакет '${bucketName}'`);
    }
}

// Адаптер
class S3Adapter implements FileStorage {
    private s3Client: AmazonS3;
    private defaultBucket = "my-app-uploads";

    constructor(s3Client: AmazonS3) {
        this.s3Client = s3Client;
    }

    saveFile(name: string, data: string): void {
        console.log(`Adapter: Адаптація виклику saveFile для AWS S3...`);
        this.s3Client.uploadObject(this.defaultBucket, name, data);
    }
}

export function testAdapterCloud() {
    console.log("--- Adapter (Cloud Storage) ---");
    const s3 = new AmazonS3();
    const storage: FileStorage = new S3Adapter(s3); // Підміняємо реалізацію

    // Бізнес-логіка продовжує використовувати старий інтерфейс
    storage.saveFile("report.pdf", "01010101");
    console.log("");
}