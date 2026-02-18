// Стара система — повертає XML
class OldApi {
  getXml(): string {
    return '<data>hello</data>';
  }
}
// А це вже типу нова ситема, яка хоче JSON
interface JsonApi {
  getJson(): string;
}

// Тут  я створив адаптер, який перетворює XML від старої системи в JSON для нової системи
export class OldApiAdapter implements JsonApi {
  constructor(private oldApi: OldApi) {}

  getJson(): string {
    const xml = this.oldApi.getXml();
    const content = xml.replace(/<\/?data>/g, '');
    return JSON.stringify({ data: content });
  }
}

export function adapterDemo() {
  console.log('\n=== ADAPTER ===');
  const adapted = new OldApiAdapter(new OldApi());
  console.log(`Old API через адаптер: ${adapted.getJson()}`);
}
