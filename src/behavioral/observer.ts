// Observer Pattern
// Визначає залежність один-до-багатьох між об'єктами так, що коли один об'єкт змінює стан,
// всі залежні об'єкти сповіщаються і оновлюються автоматично

// Інтерфейс спостерігача
interface Observer {
  update(temperature: number, humidity: number, pressure: number): void;
}

// Інтерфейс суб'єкта
interface Subject {
  registerObserver(observer: Observer): void;
  removeObserver(observer: Observer): void;
  notifyObservers(): void;
}

// Конкретний суб'єкт - Метеостанція
class WeatherStation implements Subject {
  private observers: Observer[] = [];
  private temperature: number = 0;
  private humidity: number = 0;
  private pressure: number = 0;

  registerObserver(observer: Observer): void {
    this.observers.push(observer);
    console.log(`✅ Observer registered. Total observers: ${this.observers.length}`);
  }

  removeObserver(observer: Observer): void {
    const index = this.observers.indexOf(observer);
    if (index > -1) {
      this.observers.splice(index, 1);
      console.log(`❌ Observer removed. Total observers: ${this.observers.length}`);
    }
  }

  notifyObservers(): void {
    console.log("\n📢 Notifying all observers...");
    this.observers.forEach((observer) => {
      observer.update(this.temperature, this.humidity, this.pressure);
    });
  }

  setMeasurements(temperature: number, humidity: number, pressure: number): void {
    console.log("\n🌡️  New weather measurements received:");
    console.log(`   Temperature: ${temperature}°C`);
    console.log(`   Humidity: ${humidity}%`);
    console.log(`   Pressure: ${pressure} hPa`);

    this.temperature = temperature;
    this.humidity = humidity;
    this.pressure = pressure;

    this.notifyObservers();
  }

  getTemperature(): number {
    return this.temperature;
  }

  getHumidity(): number {
    return this.humidity;
  }

  getPressure(): number {
    return this.pressure;
  }
}

// Конкретні спостерігачі
class CurrentConditionsDisplay implements Observer {
  constructor(private name: string) {}

  update(temperature: number, humidity: number, pressure: number): void {
    console.log(`\n📱 [${this.name}]`);
    console.log(`   Current conditions: ${temperature}°C and ${humidity}% humidity`);
  }
}

class StatisticsDisplay implements Observer {
  private temperatures: number[] = [];

  constructor(private name: string) {}

  update(temperature: number, humidity: number, pressure: number): void {
    this.temperatures.push(temperature);
    const avg =
      this.temperatures.reduce((a, b) => a + b, 0) / this.temperatures.length;
    const min = Math.min(...this.temperatures);
    const max = Math.max(...this.temperatures);

    console.log(`\n📊 [${this.name}]`);
    console.log(`   Avg temperature: ${avg.toFixed(1)}°C`);
    console.log(`   Min temperature: ${min}°C`);
    console.log(`   Max temperature: ${max}°C`);
  }
}

class ForecastDisplay implements Observer {
  private lastPressure: number = 0;

  constructor(private name: string) {}

  update(temperature: number, humidity: number, pressure: number): void {
    let forecast = "Unknown";

    if (pressure > this.lastPressure) {
      forecast = "Improving weather on the way! ☀️";
    } else if (pressure < this.lastPressure) {
      forecast = "Watch out for cooler, rainy weather 🌧️";
    } else {
      forecast = "More of the same 😐";
    }

    this.lastPressure = pressure;

    console.log(`\n🔮 [${this.name}]`);
    console.log(`   Forecast: ${forecast}`);
  }
}

// Демонстрація
export function demoObserver() {
  console.log("\n=== OBSERVER PATTERN ===");
  console.log("Проблема: Потрібно автоматично сповіщати багато об'єктів про зміну стану\n");

  const weatherStation = new WeatherStation();

  // Створення спостерігачів
  const currentDisplay = new CurrentConditionsDisplay("Current Conditions");
  const statisticsDisplay = new StatisticsDisplay("Statistics");
  const forecastDisplay = new ForecastDisplay("Forecast");

  // Реєстрація спостерігачів
  console.log("Registering observers:");
  weatherStation.registerObserver(currentDisplay);
  weatherStation.registerObserver(statisticsDisplay);
  weatherStation.registerObserver(forecastDisplay);

  // Перше оновлення
  weatherStation.setMeasurements(25, 65, 1013);

  // Друге оновлення
  weatherStation.setMeasurements(28, 70, 1015);

  // Видалення одного спостерігача
  console.log("\n\nRemoving Statistics Display:");
  weatherStation.removeObserver(statisticsDisplay);

  // Третє оновлення
  weatherStation.setMeasurements(22, 80, 1010);

  console.log("\n✅ Observer дозволяє підтримувати узгодженість між пов'язаними об'єктами");
}