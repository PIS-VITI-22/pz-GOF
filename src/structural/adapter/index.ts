// Стара система (несумісна)
class OldUser {
    getUserDetails() { return { nm: "Ivan", id: 999 }; }
}

// Адаптер: приводить стару систему до нового вигляду
class UserAdapter {
    constructor(private old: OldUser) {}

    get name() { return this.old.getUserDetails().nm; } // Адаптація поля 'nm' -> 'name'
    get id() { return this.old.getUserDetails().id.toString(); } // number -> string
}

// Перевірка
const oldSystem = new OldUser();
const adapter = new UserAdapter(oldSystem);

console.log(`Adapted User: ${adapter.name} (ID: ${adapter.id})`);
