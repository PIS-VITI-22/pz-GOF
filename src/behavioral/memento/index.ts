/**
 * Патерн: Memento
 * Проблема: Потрібно зберігати попередні стани об'єкта для реалізації функції скасування (Undo), не розкриваючи внутрішню структуру об'єкта.
 * Анти-приклад: Клієнтський код напряму копіює приватні поля об'єкта у свої змінні, порушуючи інкапсуляцію.
 */

// Memento (Знімок) - зберігає стан
class EditorSnapshot {
    constructor(private content: string) {}
    getContent(): string { return this.content; }
}

// Originator (Творець) - об'єкт, стан якого ми зберігаємо
class TextEditor {
    private content: string = "";

    type(words: string): void {
        this.content += words;
    }

    getContent(): string { return this.content; }

    save(): EditorSnapshot {
        console.log("Збереження стану...");
        return new EditorSnapshot(this.content);
    }

    restore(snapshot: EditorSnapshot): void {
        this.content = snapshot.getContent();
        console.log("Стан відновлено.");
    }
}

// Caretaker (Опікун) - керує історією
class HistoryManager {
    private snapshots: EditorSnapshot[] = [];

    push(snapshot: EditorSnapshot): void {
        this.snapshots.push(snapshot);
    }

    undo(editor: TextEditor): void {
        if (this.snapshots.length === 0) return;
        const lastSnapshot = this.snapshots.pop();
        if (lastSnapshot) {
            editor.restore(lastSnapshot);
        }
    }
}

export function testMemento() {
    console.log("--- Memento ---");
    const editor = new TextEditor();
    const history = new HistoryManager();

    editor.type("Рядок 1. ");
    history.push(editor.save()); // Зберегли стан

    editor.type("Рядок 2 з помилкою. ");
    console.log(`Текст: ${editor.getContent()}`);

    history.undo(editor); // Відміна
    console.log(`Текст після відміни: ${editor.getContent()}`);
    console.log("");
}