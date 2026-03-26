import { WeightAdapter } from '../structural/adapter/adapter';

console.log("=== ADAPTER ===");
// Створюємо об'єкт, який імітує ImperialSystem
const oldSystem = { getWeightInPounds: () => 150 };
const adapter = new WeightAdapter(oldSystem);

console.log(`Adapter result: ${adapter.getWeightInKilo()} kg`);