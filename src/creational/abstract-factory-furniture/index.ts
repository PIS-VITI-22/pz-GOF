/**
 * Патерн: Abstract Factory
 * Проблема: Клієнт купує меблі (стілець, диван) певного стилю (модерн, вікторіанський). Вони мають гарантовано поєднуватися між собою.
 * Анти-приклад: Ручний підбір `new ModernChair()` та `new VictorianSofa()` у клієнтському коді, що може призвести до несумісності стилів в одній кімнаті.
 */

interface Chair { sitOn(): void; }
interface Sofa { lieOn(): void; }

class ModernChair implements Chair { sitOn() { console.log("Сидимо на мінімалістичному модерн-стільці."); } }
class VictorianChair implements Chair { sitOn() { console.log("Сидимо на розкішному вікторіанському стільці."); } }

class ModernSofa implements Sofa { lieOn() { console.log("Лежимо на сучасному прямокутному дивані."); } }
class VictorianSofa implements Sofa { lieOn() { console.log("Лежимо на класичному дивані з оксамитом."); } }

interface FurnitureFactory {
    createChair(): Chair;
    createSofa(): Sofa;
}

class ModernFurnitureFactory implements FurnitureFactory {
    createChair(): Chair { return new ModernChair(); }
    createSofa(): Sofa { return new ModernSofa(); }
}

class VictorianFurnitureFactory implements FurnitureFactory {
    createChair(): Chair { return new VictorianChair(); }
    createSofa(): Sofa { return new VictorianSofa(); }
}

export function testAbstractFactoryFurniture() {
    console.log("--- Abstract Factory (Furniture) ---");
    const style: string = "victorian"; // Може приходити з налаштувань
    const factory = style === "modern" ? new ModernFurnitureFactory() : new VictorianFurnitureFactory();

    const roomChair = factory.createChair();
    const roomSofa = factory.createSofa();

    roomChair.sitOn();
    roomSofa.lieOn();
    console.log("");
}