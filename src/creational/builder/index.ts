// Builder Pattern

class House {
  walls?: string;
  roof?: string;
  windows?: number;

  show() {
    console.log(`House with ${this.walls} walls, ${this.roof} roof and ${this.windows} windows`);
  }
}

class HouseBuilder {
  private house = new House();

  buildWalls(walls: string): HouseBuilder {
    this.house.walls = walls;
    return this;
  }

  buildRoof(roof: string): HouseBuilder {
    this.house.roof = roof;
    return this;
  }

  buildWindows(windows: number): HouseBuilder {
    this.house.windows = windows;
    return this;
  }

  build(): House {
    return this.house;
  }
}

export function runBuilder() {
  const house = new HouseBuilder()
    .buildWalls("brick")
    .buildRoof("metal")
    .buildWindows(4)
    .build();

  house.show();
}
