import { runFactoryMethod } from "../src/creational/factory-method";
import { runBuilder } from "../src/creational/builder";
import { runSingleton } from "../src/creational/singleton";

import { runAdapter } from "../src/structural/adapter";
import { runFacade } from "../src/structural/facade";
import { runDecorator } from "../src/structural/decorator";

import { runStrategy } from "../src/behavioral/strategy";
import { runObserver } from "../src/behavioral/observer";

runFactoryMethod();
runBuilder();
runSingleton();

runAdapter();
runFacade();
runDecorator();

runStrategy();
runObserver();
