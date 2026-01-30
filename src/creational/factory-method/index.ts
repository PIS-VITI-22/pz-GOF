// Продукт: Загальний інтерфейс
interface Auth { login(): void; }

// Конкретні продукти
class Google implements Auth { login() { console.log('Login via Google'); } }
class GitHub implements Auth { login() { console.log('Login via GitHub'); } }

// Творець (Factory)
abstract class AuthCreator {
    abstract createAuth(): Auth;
    
    signIn() {
        const auth = this.createAuth(); // Фабричний метод
        auth.login();
    }
}

// Конкретні творці
class GoogleCreator extends AuthCreator { createAuth() { return new Google(); } }
class GitHubCreator extends AuthCreator { createAuth() { return new GitHub(); } }

// Перевірка
new GoogleCreator().signIn();
new GitHubCreator().signIn();
