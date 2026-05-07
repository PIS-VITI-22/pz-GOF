// Factory Method — визначає абстрактний метод створення об'єкта,
// підкласи вирішують який саме об'єкт створювати

interface IMessage {
  send(text: string): void;
}

class EmailMessage implements IMessage {
  send(text: string): void {
    console.log(`[Email] ${text}`);
  }
}

class SMSMessage implements IMessage {
  send(text: string): void {
    console.log(`[SMS] ${text}`);
  }
}

abstract class MessageSender {
  abstract createMessage(): IMessage;

  notify(text: string): void {
    const message = this.createMessage();
    message.send(text);
  }
}

class EmailSender extends MessageSender {
  createMessage(): IMessage {
    return new EmailMessage();
  }
}

class SMSSender extends MessageSender {
  createMessage(): IMessage {
    return new SMSMessage();
  }
}

export { MessageSender, EmailSender, SMSSender };
