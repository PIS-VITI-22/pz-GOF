class OldScanner { scanLegacy() { return "Старі дані"; } }
export class ScannerAdapter {
    private old = new OldScanner();
    scan() { return `Адаптовано: ${this.old.scanLegacy()}`; }
}