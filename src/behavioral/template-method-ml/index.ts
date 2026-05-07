/**
 * Патерн: Template Method
 * Приклад: Пайплайн машинного навчання (ML Pipeline)
 * Проблема: Процес навчання будь-якої моделі завжди має однакові кроки (завантаження даних, очищення, тренування), але алгоритми відрізняються.
 * Анти-приклад: Дублювання одного і того ж 4-крокового процесу у класах `NeuralNetTrainer` та `DecisionTreeTrainer`.
 */

abstract class MLTrainingPipeline {
    // Шаблонний метод, який фіксує кістяк алгоритму
    public runPipeline(): void {
        this.loadData();
        this.preprocessData();
        this.trainModel();
        this.evaluateModel();
    }

    private loadData(): void {
        console.log("[ML Pipeline] Крок 1: Завантаження датасету з бази даних...");
    }

    private evaluateModel(): void {
        console.log("[ML Pipeline] Крок 4: Оцінка точності (Accuracy score).\n");
    }

    // Ці методи обов'язково треба реалізувати в підкласах
    protected abstract preprocessData(): void;
    protected abstract trainModel(): void;
}

class NeuralNetworkTrainer extends MLTrainingPipeline {
    protected preprocessData(): void {
        console.log("[Нейромережа] Крок 2: Нормалізація значень від 0 до 1 та тензоризація.");
    }
    protected trainModel(): void {
        console.log("[Нейромережа] Крок 3: Тренування з використанням зворотного поширення помилки (Backpropagation).");
    }
}

class DecisionTreeTrainer extends MLTrainingPipeline {
    protected preprocessData(): void {
        console.log("[Дерево рішень] Крок 2: Кодування категоріальних змінних (One-Hot Encoding).");
    }
    protected trainModel(): void {
        console.log("[Дерево рішень] Крок 3: Побудова гілок на основі інформаційної ентропії.");
    }
}

export function testTemplateMethodML() {
    console.log("--- Template Method (Machine Learning Pipeline) ---");
    const nn = new NeuralNetworkTrainer();
    nn.runPipeline();

    const dt = new DecisionTreeTrainer();
    dt.runPipeline();
}