class EmailService {
    send(message: string): string {
        return `Email sent: ${message}`;
    }
}

class SMSService {
    send(message: string): string {
        return `SMS sent: ${message}`;
    }
}

export class NotificationFacade {
    private emailService = new EmailService();
    private smsService = new SMSService();

    notifyAll(message: string): void {
        console.log(this.emailService.send(message));
        console.log(this.smsService.send(message));
    }
}

export function runFacadeDemo(): void {
    const notifier = new NotificationFacade();
    notifier.notifyAll('New update available');
}
