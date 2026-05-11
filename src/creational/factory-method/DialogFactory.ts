export interface Button {
    render(): string;
}

export class WindowsButton implements Button {
    render(): string {
        return 'Render Windows button';
    }
}

export class WebButton implements Button {
    render(): string {
        return 'Render Web button';
    }
}

export abstract class Dialog {
    abstract createButton(): Button;

    render(): string {
        const button = this.createButton();
        return `Dialog uses: ${button.render()}`;
    }
}

export class WindowsDialog extends Dialog {
    createButton(): Button {
        return new WindowsButton();
    }
}

export class WebDialog extends Dialog {
    createButton(): Button {
        return new WebButton();
    }
}

export function runFactoryMethodDemo(): void {
    const dialogs = [new WindowsDialog(), new WebDialog()];
    dialogs.forEach((dialog) => {
        console.log(dialog.render());
    });
}
