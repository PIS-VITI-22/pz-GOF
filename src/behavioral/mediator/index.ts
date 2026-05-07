/**
 * Патерн: Mediator
 * Проблема: Класи починають напряму спілкуватися один з одним, створюючи хаотичну павутину зв'язків (Spaghetti Code).
 * Анти-приклад: Кожен користувач чату має масив посилань на ВСІХ інших користувачів, щоб відправити їм повідомлення напряму.
 */

interface ChatMediator {
    sendMessage(msg: string, user: User): void;
    addUser(user: User): void;
}

class ChatRoom implements ChatMediator {
    private users: User[] = [];

    addUser(user: User): void {
        this.users.push(user);
    }

    sendMessage(msg: string, sender: User): void {
        for (const user of this.users) {
            // Не відправляємо повідомлення самому собі
            if (user !== sender) {
                user.receive(msg);
            }
        }
    }
}

class User {
    constructor(private name: string, private mediator: ChatMediator) {
        this.mediator.addUser(this);
    }

    send(msg: string): void {
        console.log(`[${this.name} відправляє]: ${msg}`);
        this.mediator.sendMessage(msg, this);
    }

    receive(msg: string): void {
        console.log(`[${this.name} отримує]: ${msg}`);
    }
}

export function testMediator() {
    console.log("--- Mediator ---");
    const chatRoom = new ChatRoom();

    const user1 = new User("Олексій", chatRoom);
    const user2 = new User("Марія", chatRoom);
    const user3 = new User("Іван", chatRoom);

    user1.send("Привіт всім!");
    console.log("");
}