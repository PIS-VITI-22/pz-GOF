/**
 * Патерн: Strategy
 * Проблема: Алгоритми підрахунку спалених калорій та навантаження різняться залежно від типу тренування (біг, скелелазіння).
 * Анти-приклад: Величезний клас `Athlete` з методом `calculateMetrics()`, який містить гігантський блок `switch(workoutType)`.
 */

interface WorkoutStrategy {
    calculateMetrics(durationMinutes: number): void;
}

class ClimbingStrategy implements WorkoutStrategy {
    calculateMetrics(durationMinutes: number): void {
        const calories = durationMinutes * 10; // Умовний коефіцієнт
        console.log(`[Скелелазіння] Спалено калорій: ${calories}. Основне навантаження: Спина, передпліччя, хват.`);
    }
}

class RunningStrategy implements WorkoutStrategy {
    calculateMetrics(durationMinutes: number): void {
        const calories = durationMinutes * 12;
        console.log(`[Біг] Спалено калорій: ${calories}. Основне навантаження: Кардіо, ноги.`);
    }
}

class FitnessTrackerContext {
    private strategy: WorkoutStrategy;

    constructor(strategy: WorkoutStrategy) {
        this.strategy = strategy;
    }

    setWorkout(strategy: WorkoutStrategy): void {
        this.strategy = strategy;
    }

    finishWorkout(durationMinutes: number): void {
        console.log("Синхронізація зі Strava/Race Expert...");
        this.strategy.calculateMetrics(durationMinutes);
    }
}

export function testStrategyFitness() {
    console.log("--- Strategy (Fitness Routine) ---");
    const tracker = new FitnessTrackerContext(new ClimbingStrategy());
    tracker.finishWorkout(60);

    console.log("Зміна активності...");
    tracker.setWorkout(new RunningStrategy());
    tracker.finishWorkout(45);
    console.log("");
}