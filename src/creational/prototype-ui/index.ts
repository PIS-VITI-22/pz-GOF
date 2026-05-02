/**
 * Патерн: Prototype
 * Проблема: Користувач хоче скопіювати складну фігуру на полотні з усіма її стилями, розмірами та кольорами.
 * Анти-приклад: Ручне створення нової фігури і перенесення 20+ властивостей по одній (`newShape.color = old.color; newShape.border = old.border; ...`).
 */

interface Shape {
    clone(): Shape;
    draw(): void;
}

class Rectangle implements Shape {
    constructor(
        public width: number,
        public height: number,
        public color: string
    ) {}

    clone(): this {
        // Клонування через Object.assign для збереження прототипу
        return Object.assign(Object.create(Object.getPrototypeOf(this)), this);
    }

    draw(): void {
        console.log(`Малюємо прямокутник ${this.width}x${this.height}, колір: ${this.color}`);
    }
}

export function testPrototypeUI() {
    console.log("--- Prototype (UI Shapes) ---");
    const originalRect = new Rectangle(100, 50, "Червоний");

    // Користувач натиснув Ctrl+C / Ctrl+V
    const clonedRect = originalRect.clone();
    clonedRect.color = "Синій"; // Змінюємо лише колір у клона

    originalRect.draw();
    clonedRect.draw();
    console.log("");
}