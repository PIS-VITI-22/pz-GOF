// Adapter

class OldSystem {
  specificRequest() {
    return "Old system data";
  }
}

interface NewSystem {
  request(): string;
}

class Adapter implements NewSystem {
  constructor(private oldSystem: OldSystem) {}

  request(): string {
    return this.oldSystem.specificRequest();
  }
}

export function runAdapter() {
  const adapter = new Adapter(new OldSystem());
  console.log(adapter.request());
}
