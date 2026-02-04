
class DB { check() { console.log(" Checking DB..."); return true; } }
class Token { gen() { console.log(" Generating Token..."); return "ABC-Token"; } }
class Mail { send() { console.log(" Sending Email..."); } }


class AuthFacade {
   
    private db = new DB();
    private token = new Token();
    private mail = new Mail();

    login() {
        console.log("--- Starting Login ---");
        if (this.db.check()) {
            const t = this.token.gen();
            this.mail.send();
            console.log(`Done! Your token: ${t}`);
        }
    }
}


new AuthFacade().login();
