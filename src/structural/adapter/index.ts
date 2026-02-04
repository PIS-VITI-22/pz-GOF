
class OldUser {
    getUserDetails() { return { nm: "Ivan", id: 999 }; }
}


class UserAdapter {
    constructor(private old: OldUser) {}

    get name() { return this.old.getUserDetails().nm; } 
    get id() { return this.old.getUserDetails().id.toString(); } 
}


const oldSystem = new OldUser();
const adapter = new UserAdapter(oldSystem);

console.log(`Adapted User: ${adapter.name} (ID: ${adapter.id})`);
