class Session {
    private static instance: Session;
    public currentUser: string = 'Guest';

    private constructor() { }

    static get(): Session {
        // Якщо екземпляр не існує — створюємо, якщо є — повертаємо
        return Session.instance || (Session.instance = new Session());
    }
}

// Перевірка
const s1 = Session.get();
s1.currentUser = "SuperAdmin"; // Зміна стану в змінній s1

const s2 = Session.get();
console.log(`Current User in s2: ${s2.currentUser}`); // s2 бачить зміни
console.log(`Is same object? ${s1 === s2}`);
