
interface Auth { login(): void; }


class Google implements Auth { login() { console.log('Login via Google'); } }
class GitHub implements Auth { login() { console.log('Login via GitHub'); } }


abstract class AuthCreator {
    abstract createAuth(): Auth;
    
    signIn() {
        const auth = this.createAuth(); 
        auth.login();
    }
}


class GoogleCreator extends AuthCreator { createAuth() { return new Google(); } }
class GitHubCreator extends AuthCreator { createAuth() { return new GitHub(); } }


new GoogleCreator().signIn();
new GitHubCreator().signIn();
