// Проблема: Необхідність повідомляти інші об'єкти про зміну стану одного об'єкта.
// Рішення: Механізм підписки, де об'єкт (видавець) веде список залежних від нього об'єктів (підписників).

interface Observer {
    update(temperature: number): void;
}

export class WeatherStation {
    private observers: Observer[] = [];
    private temperature: number = 0;

    addObserver(observer: Observer) {
        this.observers.push(observer);
    }

    setTemperature(temp: number) {
        console.log(`\nМетеостанція: нова температура ${temp}°C`);
        this.temperature = temp;
        this.notifyObservers();
    }

    private notifyObservers() {
        for (const observer of this.observers) {
            observer.update(this.temperature);
        }
    }
}

export class PhoneDisplay implements Observer {
    update(temperature: number): void {
        console.log(`Телефон: Температура оновилась до ${temperature}°C`);
    }
}

export class WindowDisplay implements Observer {
    update(temperature: number): void {
        console.log(`Вікно: Надворі зараз ${temperature}°C`);
    }
}