/**
 * Патерн: Abstract Factory
 * Приклад: Інфраструктура генеративних ШІ-моделей
 * Проблема: Залежно від підписки користувача (Базова чи Pro), система має надавати доступ до різних моделей генерації тексту та зображень.
 * Анти-приклад: Жорстке використання умов `if (isPro) new AdvancedModel() else new BasicModel()` по всьому коду додатку.
 */

interface TextGenerator { generateText(prompt: string): void; }
interface ImageGenerator { generateImage(prompt: string): void; }

// Сімейство Pro (висока якість)
class ProTextGenerator implements TextGenerator {
    generateText(prompt: string) { console.log(`[Pro AI] Розгорнута аналітика для запиту: "${prompt}"`); }
}
class ProImageGenerator implements ImageGenerator {
    generateImage(prompt: string) { console.log(`[Pro AI] Рендер високоякісного зображення: "${prompt}"`); }
}

// Сімейство Basic (швидкі відповіді)
class BasicTextGenerator implements TextGenerator {
    generateText(prompt: string) { console.log(`[Basic AI] Коротка відповідь для запиту: "${prompt}"`); }
}
class BasicImageGenerator implements ImageGenerator {
    generateImage(prompt: string) { console.log(`[Basic AI] Генерація ескізу: "${prompt}"`); }
}

// Абстрактна фабрика
interface AIFactory {
    createTextModel(): TextGenerator;
    createImageModel(): ImageGenerator;
}

class ProAIFactory implements AIFactory {
    createTextModel(): TextGenerator { return new ProTextGenerator(); }
    createImageModel(): ImageGenerator { return new ProImageGenerator(); }
}

class BasicAIFactory implements AIFactory {
    createTextModel(): TextGenerator { return new BasicTextGenerator(); }
    createImageModel(): ImageGenerator { return new BasicImageGenerator(); }
}

export function testAbstractFactoryAI() {
    console.log("--- Abstract Factory (AI Service Tiers) ---");
    const hasProSubscription = true;
    const factory: AIFactory = hasProSubscription ? new ProAIFactory() : new BasicAIFactory();

    const textAI = factory.createTextModel();
    const imageAI = factory.createImageModel();

    textAI.generateText("Поясни квантову механіку");
    imageAI.generateImage("Кіт у космосі");
    console.log("");
}