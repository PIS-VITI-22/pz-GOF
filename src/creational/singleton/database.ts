export class DatabaseConnection {
    private static instance: DatabaseConnection;
    private connectionString: string;

    // Приватний конструктор забороняє `new DatabaseConnection()`
    private constructor() {
        this.connectionString = "postgres://military_db:5432/roster";
        console.log("⚡ Підключення до БД ініціалізовано.");
    }

    public static getInstance(): DatabaseConnection {
        if (!DatabaseConnection.instance) {
            DatabaseConnection.instance = new DatabaseConnection();
        }
        return DatabaseConnection.instance;
    }

    public query(sql: string): void {
        console.log(`[DB Query]: ${sql} (через з'єднання ${this.connectionString})`);
    }
}