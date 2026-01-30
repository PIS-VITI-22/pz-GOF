// Суб'єкт (Subject)
class AuthService {
    private listeners: Function[] = []; // Список функцій-слухачів

    subscribe(fn: Function) {
        this.listeners.push(fn);
    }

    login(username: string) {
        console.log(`User '${username}' logged in.`);
        // Сповіщаємо всіх слухачів
        this.listeners.forEach(fn => fn(username));
    }
}

// Перевірка
const auth = new AuthService();

// Додаємо прості слухачі (Observers) через Callbacks
auth.subscribe((u: string) => console.log(`[Log]: Saved login record for ${u}`));
auth.subscribe((u: string) => console.log(`[Email]: Sent welcome pack to ${u}`));

auth.login("Admin");
