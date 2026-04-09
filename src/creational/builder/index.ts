class Report {
  constructor(
    public title: string,
    public header: string,
    public body: string,
    public footer: string,
  ) {}

  print(): string {
    return [this.title, this.header, this.body, this.footer].join('\n');
  }
}

class ReportBuilder {
  private title = 'Untitled';
  private header = 'No header';
  private body = 'No body';
  private footer = 'No footer';

  setTitle(title: string): this {
    this.title = title;
    return this;
  }

  setHeader(header: string): this {
    this.header = header;
    return this;
  }

  setBody(body: string): this {
    this.body = body;
    return this;
  }

  setFooter(footer: string): this {
    this.footer = footer;
    return this;
  }

  build(): Report {
    return new Report(this.title, this.header, this.body, this.footer);
  }
}

export function runBuilderDemo(): void {
  console.log('\n=== Creational: Builder ===');
  console.log('Problem: creating a complex object with many optional parts is hard and error-prone.');
  console.log('Anti-example: long constructor with many parameters, some of them null or empty.');

  const report = new ReportBuilder()
    .setTitle('Daily Unit Report')
    .setHeader('Header: personnel status')
    .setBody('Body: 125 present, 3 on leave, 1 sick')
    .setFooter('Footer: signed by duty officer')
    .build();

  console.log(report.print());
  console.log('Improvement: step-by-step construction makes code readable and flexible.');
}
