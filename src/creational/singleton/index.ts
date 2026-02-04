class Session {
    private static instance: Session;
    public currentUser: string = 'Guest';

    private constructor() { }

    static get(): Session {
       
        return Session.instance || (Session.instance = new Session());
    }
}


const s1 = Session.get();
s1.currentUser = "SuperAdmin";

const s2 = Session.get();
console.log(`Current User in s2: ${s2.currentUser}`); 
console.log(`Is same object? ${s1 === s2}`);
