# Practical lesson pz-GOF
# Реалізація GOF патернів проєктування (Auth System Theme)

> У цьому занятті студенти отримують практичний досвід імплементації класичних патернів проєктування (GoF — Gang of Four).
> Тема реалізації: **Система авторизації та керування користувачами**.

---

## Directory Structure

```
src/
├── behavioral/
│   └── observer/       # Pattern: Observer (Security Monitor)
├── creational/
│   ├── factory-method/ # Pattern: Factory Method (Auth Providers)
│   └── singleton/      # Pattern: Singleton (Session Manager)
└── structural/
    ├── adapter/        # Pattern: Adapter (Legacy User Adapter)
    └── facade/         # Pattern: Facade (Auth Flow Facade)
```

## Implemented Patterns

### 1. Singleton (Creational)
**Problem:** Need a single global access point to the current user's session state (is logged in? who is it? what is the token?).
**Solution:** `SessionManager` class restricts instantiation to one object and holds the `currentUser` and `token`.
**Auth Context:** Keeps the browser/app session active.

### 2. Factory Method (Creational)
**Problem:** The app needs to support multiple login methods (Google, GitHub, Email), and we want to decouple the login logic from the specific provider implementation.
**Solution:** `AuthProviderFactory` defines an interface for creating authenticators, while `GoogleAuthFactory` etc. implement the actual creation.
**Auth Context:** Selecting "Login with Google" vs "Login with GitHub".

### 3. Adapter (Structural)
**Problem:** We have a legacy database with `LegacyUser` objects (fields: `db_pk`, `contact_mail`), but our new system expects `IModernUser` (fields: `id`, `email`).
**Solution:** `LegacyUserAdapter` wraps the old object and translates calls to the new interface.
**Auth Context:** Migrating users from an old system without rewriting the core auth logic.

### 4. Facade (Structural)
**Problem:** The login process involves many steps: checking the DB, hashing passwords, generating JWT tokens, and sending 2FA codes.
**Solution:** `AuthFacade` provides a simple `login(email, password)` method that orchestrates all these underlying services.
**Auth Context:** The "Login" button click handler only calls one simple function instead of 5 services.

### 5. Observer (Behavioral)
**Problem:** Multiple independent components need to react when a user logs in or fails to log in (Audit Logs, Email Alerts, Welcome Messages).
**Solution:** `AuthContext` (Subject) notifies all attached observers (Logger, Alerter) whenever a login event occurs.
**Auth Context:** Detecting brute-force attacks (via Alerts) or tracking usage (via Logs).

---

## How to Run

Ensure you have `ts-node` installed or use `npx`.

### Install Dependencies
```bash
npm install
```

### Run Examples

1. **Singleton (Session):**
   ```bash
   npx ts-node src/creational/singleton/index.ts
   ```

2. **Factory Method (Providers):**
   ```bash
   npx ts-node src/creational/factory-method/index.ts
   ```

3. **Adapter (Legacy Users):**
   ```bash
   npx ts-node src/structural/adapter/index.ts
   ```

4. **Facade (Login Flow):**
   ```bash
   npx ts-node src/structural/facade/index.ts
   ```

5. **Observer (Security Events):**
   ```bash
   npx ts-node src/behavioral/observer/index.ts
   ```

---

## Conclusions

Цей проєкт демонструє, як патерни проєктування допомагають побудувати, гнучку та безпечну систему авторизації:
*   **Singleton** гарантує цілісність сесії.
*   **Factory Method** дозволяє легко додавати нові способи входу (наприклад, Facebook або Apple) без зміни існуючого коду.
*   **Adapter** дозволяє інтегрувати старі системи.
*   **Facade** приховує криптографічну складність від UI.
*   **Observer** дозволяє підключати нові системи безпеки та аналітики без втручання в код логіна.
