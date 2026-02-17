interface USBCPhone {
    chargeWithUSBC(): void;
}

export class LightningCable {
    public plugLightning(): void {
        console.log("Lightning cable plugged in.");
    }
}

export class LightningToUSBCAdapter implements USBCPhone {
    private lightningCable: LightningCable;

    constructor(cable: LightningCable) {
        this.lightningCable = cable;
    }

    public chargeWithUSBC(): void {
        console.log("Adapter: Converting USB-C signal to Lightning...");
        this.lightningCable.plugLightning();
    }
}