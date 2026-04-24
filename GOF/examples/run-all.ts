

import { demoFactoryMethod } from "../src/creational/factory-method/index.ts";
import { demoBuilder } from "../src/creational/builder/index.ts";

import { demoAdapter } from "../src/structural/adapter/index.ts";
import { demoDecorator } from "../src/structural/decorator/index.ts";

import { demoStrategy } from "../src/behavioral/strategy/index.ts";
import { demoObserver } from "../src/behavioral/observer/index.ts";

const line = () => console.log("\n" + "-".repeat(50) + "\n");

demoFactoryMethod();
line();
demoBuilder();
line();
demoAdapter();
line();
demoDecorator();
line();
demoStrategy();
line();
demoObserver();
