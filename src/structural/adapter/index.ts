interface ModernPrinter {
  print(text: string): string;
}

class LegacyPrinter {
  printTextLegacy(text: string): string {
    return `Legacy printer output: ${text}`;
  }
}

class PrinterAdapter implements ModernPrinter {
  constructor(private readonly legacyPrinter: LegacyPrinter) {}

  print(text: string): string {
    return this.legacyPrinter.printTextLegacy(text);
  }
}

export function runAdapterDemo(): void {
  console.log('\n=== Structural: Adapter ===');
  console.log('Problem: existing code expects one interface, but third-party or legacy code provides another.');
  console.log('Anti-example: rewriting all client code or duplicating conversion logic everywhere.');

  const printer: ModernPrinter = new PrinterAdapter(new LegacyPrinter());
  console.log(printer.print('Order #42 has been processed'));
  console.log('Improvement: adapter lets incompatible interfaces work together without changing legacy code.');
}
