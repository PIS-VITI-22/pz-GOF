// Цільовий інтерфейс (New System)
interface ISoldier {
    id: number;
    name: string;
    rank: string;
}

// Адаптований клас (Legacy System)
class OldPersonnelSystem {
    public getSoldierDataCSV(): string {
        return "101;Petrenko;Sergeant";
    }
}

// Адаптер
export class PersonnelAdapter {
    private legacySystem: OldPersonnelSystem;

    constructor(legacySystem: OldPersonnelSystem) {
        this.legacySystem = legacySystem;
    }

    public getSoldier(): ISoldier {
        const csv = this.legacySystem.getSoldierDataCSV();
        const data = csv.split(';');
        
        // Трансформація даних
        return {
            id: parseInt(data[0]),
            name: data[1],
            rank: data[2]
        };
    }
}