// Проблема: Складне створення об'єкта з багатьма параметрами (уникнення "телескопічного конструктора").
// Рішення: Розділення конструювання складного об'єкта та його представлення.

class House {
    public walls: number = 0;
    public doors: number = 0;
    public hasRoof: boolean = false;
    public hasGarage: boolean = false;

    showInfo(): void {
        console.log(`Будинок: стін - ${this.walls}, дверей - ${this.doors}, дах - ${this.hasRoof}, гараж - ${this.hasGarage}`);
    }
}

interface HouseBuilder {
    buildWalls(count: number): this;
    buildDoors(count: number): this;
    buildRoof(): this;
    buildGarage(): this;
    getResult(): House;
}

export class ConcreteHouseBuilder implements HouseBuilder {
    private house: House;

    constructor() {
        this.house = new House();
    }

    buildWalls(count: number): this {
        this.house.walls = count;
        return this;
    }

    buildDoors(count: number): this {
        this.house.doors = count;
        return this;
    }

    buildRoof(): this {
        this.house.hasRoof = true;
        return this;
    }

    buildGarage(): this {
        this.house.hasGarage = true;
        return this;
    }

    getResult(): House {
        return this.house;
    }
}