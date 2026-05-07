/**
 * Патерн: Flyweight
 * Проблема: У програмі (наприклад, у грі) створюються десятки тисяч об'єктів (дерев у лісі), і оперативної пам'яті не вистачає.
 * Анти-приклад: Зберігання 3D-моделі, текстури та кольору в КОЖНОМУ об'єкті дерева, що швидко вичерпує RAM.
 */

// Внутрішній (спільний) стан
class TreeType {
    constructor(public name: string, public color: string, public texture: string) {}

    draw(canvas: string, x: number, y: number): void {
        console.log(`Малюємо ${this.name} (${this.color}) з текстурою ${this.texture} на координатах [${x}, ${y}] у ${canvas}`);
    }
}

// Фабрика легковаговиків, яка кешує спільні стани
class TreeFactory {
    private static treeTypes: { [key: string]: TreeType } = {};

    static getTreeType(name: string, color: string, texture: string): TreeType {
        const key = `${name}_${color}_${texture}`;
        if (!this.treeTypes[key]) {
            this.treeTypes[key] = new TreeType(name, color, texture);
            console.log(`[Кеш] Створено новий тип дерева: ${name}`);
        }
        return this.treeTypes[key];
    }
}

// Контекст (зовнішній стан)
class Tree {
    constructor(private x: number, private y: number, private type: TreeType) {}
    draw(canvas: string): void { this.type.draw(canvas, this.x, this.y); }
}

export function testFlyweight() {
    console.log("--- Flyweight ---");
    const forest: Tree[] = [];

    // Саджаємо 5 дубів. Зверніть увагу: TreeType створюється лише один раз!
    for (let i = 0; i < 5; i++) {
        const type = TreeFactory.getTreeType("Дуб", "Зелений", "oak_texture.png");
        forest.push(new Tree(i * 10, i * 20, type));
    }

    forest[0].draw("Поле 1");
    forest[4].draw("Поле 1");
    console.log("");
}