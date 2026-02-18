class MedicalService {
    checkHealth(soldier: string) { console.log(`🏥 Медпункт: ${soldier} здоровий.`); }
}

class WeaponryService {
    issueWeapon(soldier: string) { console.log(`🔫 Зброярня: ${soldier} отримав АК-74.`); }
}

class InstructorService {
    conductBriefing() { console.log(`📢 Інструктаж: Правила несення служби зачитано.`); }
}

// Фасад
export class DutyStartFacade {
    private medic: MedicalService;
    private armory: WeaponryService;
    private instructor: InstructorService;

    constructor() {
        this.medic = new MedicalService();
        this.armory = new WeaponryService();
        this.instructor = new InstructorService();
    }

    public startDutyShift(soldierName: string) {
        console.log(`--- Початок заступання в наряд для: ${soldierName} ---`);
        this.medic.checkHealth(soldierName);
        this.instructor.conductBriefing();
        this.armory.issueWeapon(soldierName);
        console.log(`✅ ${soldierName} заступив на чергування.\n`);
    }
}