export class OldAPI {
  specificRequest(): string {
    return "старий API";
  }
}

export interface NewAPI {
  request(): string;
}

export class Adapter implements NewAPI {
  constructor(private oldApi: OldAPI) {}

  request(): string {
    return this.oldApi.specificRequest();
  }
}