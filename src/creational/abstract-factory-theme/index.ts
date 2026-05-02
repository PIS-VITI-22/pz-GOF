/**
 * Патерн: Abstract Factory
 * Проблема: Потрібно підтримувати Світлу та Темну теми в додатку. Кнопки, поля вводу та фони мають змінюватися синхронно і пасувати одне одному.
 * Анти-приклад: Жорстко прописані кольори в кожному компоненті або кудись переданий прапорець `isDark` з купою if/else у кожному методі відмальовки.
 */

interface Button { paint(): void; }
interface Checkbox { paint(): void; }

class DarkButton implements Button { paint() { console.log("Відмальовка Темної кнопки (білий текст, чорний фон)"); } }
class LightButton implements Button { paint() { console.log("Відмальовка Світлої кнопки (чорний текст, білий фон)"); } }

class DarkCheckbox implements Checkbox { paint() { console.log("Відмальовка Темного чекбокса"); } }
class LightCheckbox implements Checkbox { paint() { console.log("Відмальовка Світлого чекбокса"); } }

interface ThemeFactory {
    createButton(): Button;
    createCheckbox(): Checkbox;
}

class DarkThemeFactory implements ThemeFactory {
    createButton(): Button { return new DarkButton(); }
    createCheckbox(): Checkbox { return new DarkCheckbox(); }
}

class LightThemeFactory implements ThemeFactory {
    createButton(): Button { return new LightButton(); }
    createCheckbox(): Checkbox { return new LightCheckbox(); }
}

export function testAbstractFactoryTheme() {
    console.log("--- Abstract Factory (UI Themes) ---");
    const userPrefersDark = true;
    const themeFactory: ThemeFactory = userPrefersDark ? new DarkThemeFactory() : new LightThemeFactory();

    const btn = themeFactory.createButton();
    const chk = themeFactory.createCheckbox();

    btn.paint();
    chk.paint();
    console.log("");
}