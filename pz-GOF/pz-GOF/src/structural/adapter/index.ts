class OldSystem {
  oldRequest() {
    return "Legacy data";
  }
}

export class Adapter {
  constructor(private oldSystem: OldSystem) {}

  request() {
    return this.oldSystem.oldRequest();
  }
}