/**
 * Патерн: Visitor
 * Проблема: Потрібно додати нову операцію (наприклад, експорт в XML) для цілої ієрархії класів (Абзац, Зображення, Таблиця), не змінюючи код цих класів.
 * Анти-приклад: Додавання методу `exportToXML()` у кожен клас вузла. А потім `exportToJSON()`. Класи роздуваються від невластивої їм логіки.
 */

// Інтерфейс вузла
interface DocumentElement {
    accept(visitor: Visitor): void;
}

class Paragraph implements DocumentElement {
    constructor(public text: string) {}
    accept(visitor: Visitor): void { visitor.visitParagraph(this); }
}

class ImageNode implements DocumentElement {
    constructor(public src: string) {}
    accept(visitor: Visitor): void { visitor.visitImage(this); }
}

// Інтерфейс відвідувача
interface Visitor {
    visitParagraph(element: Paragraph): void;
    visitImage(element: ImageNode): void;
}

// Конкретна операція (Відвідувач), винесена в окремий клас
class XMLExporterVisitor implements Visitor {
    visitParagraph(element: Paragraph): void {
        console.log(`<paragraph>${element.text}</paragraph>`);
    }

    visitImage(element: ImageNode): void {
        console.log(`<image src="${element.src}" />`);
    }
}

export function testVisitor() {
    console.log("--- Visitor ---");
    const document: DocumentElement[] = [
        new Paragraph("Це вступний абзац."),
        new ImageNode("logo.png"),
        new Paragraph("Висновок.")
    ];

    const xmlExporter = new XMLExporterVisitor();

    console.log("Експорт документа в XML:");
    for (const node of document) {
        node.accept(xmlExporter); // Подвійна диспетчеризація
    }
    console.log("");
}