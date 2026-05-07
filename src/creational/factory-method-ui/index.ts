/**
 * Патерн: Factory Method
 * Проблема: Створення кросплатформного UI. Логіка вікна (Dialog) однакова, але кнопки всередині мають бути різними для Windows та Web.
 * Анти-приклад: Написання коду `if (os === 'Windows') { new WinButton() }` прямо в методі рендеру вікна.
 */

interface Button {
    render(): void;
    onClick(f: () => void): void;
}

class WindowsButton implements Button {
    render(): void { console.log("Рендер кнопки у стилі Windows (з тінями та рамками)."); }
    onClick(f: () => void): void { console.log("Windows Button прив'язала подію."); f(); }
}

class WebButton implements Button {
    render(): void { console.log("Рендер кнопки у стилі Web (HTML/CSS)."); }
    onClick(f: () => void): void { console.log("Web Button прив'язала подію."); f(); }
}

abstract class Dialog {
    // Фабричний метод
    public abstract createButton(): Button;

    public renderWindow(): void {
        console.log("Відмальовка рамки вікна...");
        const okButton = this.createButton();
        okButton.render();
        okButton.onClick(() => console.log("Кнопку натиснуто!\n"));
    }
}

class WindowsDialog extends Dialog {
    public createButton(): Button { return new WindowsButton(); }
}

class WebDialog extends Dialog {
    public createButton(): Button { return new WebButton(); }
}

export function testFactoryMethodUI() {
    console.log("--- Factory Method (UI) ---");
    const winDialog = new WindowsDialog();
    winDialog.renderWindow();

    const webDialog = new WebDialog();
    webDialog.renderWindow();
}