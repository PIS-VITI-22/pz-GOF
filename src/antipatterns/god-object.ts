class GodAuthSystem {
  private users: { [login: string]: string } = {};
  private session: string | null = null;

  login(login: string, password: string) {
    if (this.users[login] === password) {
      this.session = login;
      this.sendEmail(login, 'Вхід виконано!');
      this.log('Успішний вхід: ' + login);
      return true;
    }
    this.log('Невдалий вхід: ' + login);
    return false;
  }

  register(login: string, password: string, email: string) {
    this.users[login] = password;
    this.sendEmail(email, 'Вас зареєстровано!');
    this.log('Реєстрація: ' + login);
  }

  sendEmail(to: string, text: string) {
    console.log(`Email для ${to}: ${text}`);
  }

  log(msg: string) {
    console.log('LOG:', msg);
  }
}

const god = new GodAuthSystem();
god.register('vasya', '123', 'vasya@email.com');

god.login('vasya', '123');

export default GodAuthSystem;

