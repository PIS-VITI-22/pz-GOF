// Інтерфейс продукту
interface Report {
    generate(): string;
}

// Конкретні продукти
class LeaveReport implements Report {
    generate(): string {
        return "📄 ГЕНЕРАЦІЯ: Рапорт на відпустку для курсанта.";
    }
}

class DutyChangeReport implements Report {
    generate(): string {
        return "📄 ГЕНЕРАЦІЯ: Рапорт на підміну в наряді.";
    }
}

// Фабрика
export abstract class ReportFactory {
    public abstract createReport(): Report;

    public printReport(): void {
        const report = this.createReport();
        console.log(report.generate());
    }
}

// Конкретні фабрики
export class LeaveReportFactory extends ReportFactory {
    public createReport(): Report {
        return new LeaveReport();
    }
}

export class DutyChangeReportFactory extends ReportFactory {
    public createReport(): Report {
        return new DutyChangeReport();
    }
}