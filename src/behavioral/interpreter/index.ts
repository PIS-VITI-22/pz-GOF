/**
 * Патерн: Interpreter
 * Проблема: Потрібно обробляти (парсити) просту мову, логічні або математичні вирази.
 * Анти-приклад: Використання сотень вкладених if/else та регулярних виразів для розбору конструкцій на кшталт "A AND B OR C".
 */

// Контекст зберігає змінні та їхні значення
class Context {
    private variables: Map<string, boolean> = new Map();
    set(name: string, value: boolean) { this.variables.set(name, value); }
    get(name: string): boolean { return this.variables.get(name) || false; }
}

// Абстрактний вираз
interface Expression {
    interpret(context: Context): boolean;
}

// Термінальний вираз (листок дерева)
class VariableExpression implements Expression {
    constructor(private name: string) {}
    interpret(context: Context): boolean { return context.get(this.name); }
}

// Нетермінальний вираз (логічне І)
class AndExpression implements Expression {
    constructor(private expr1: Expression, private expr2: Expression) {}
    interpret(context: Context): boolean {
        return this.expr1.interpret(context) && this.expr2.interpret(context);
    }
}

// Нетермінальний вираз (логічне АБО)
class OrExpression implements Expression {
    constructor(private expr1: Expression, private expr2: Expression) {}
    interpret(context: Context): boolean {
        return this.expr1.interpret(context) || this.expr2.interpret(context);
    }
}

export function testInterpreter() {
    console.log("--- Interpreter ---");
    const context = new Context();
    context.set("isUser", true);
    context.set("isAdmin", false);

    const isUserExpr = new VariableExpression("isUser");
    const isAdminExpr = new VariableExpression("isAdmin");

    // Будуємо дерево вираз: isUser OR isAdmin
    const canAccessPanel = new OrExpression(isUserExpr, isAdminExpr);
    // Будуємо дерево вираз: isUser AND isAdmin
    const canDeleteUsers = new AndExpression(isUserExpr, isAdminExpr);

    console.log(`Доступ до панелі (isUser OR isAdmin): ${canAccessPanel.interpret(context)}`);
    console.log(`Право видаляти (isUser AND isAdmin): ${canDeleteUsers.interpret(context)}`);
    console.log("");
}