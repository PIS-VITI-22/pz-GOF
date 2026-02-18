// Factory Method

interface Animal {
  speak(): void;
}

class Dog implements Animal {
  speak(): void {
    console.log("Dog: Woof 🐶");
  }
}

class Cat implements Animal {
  speak(): void {
    console.log("Cat: Meow 🐱");
  }
}

abstract class AnimalFactory {
  abstract createAnimal(): Animal;

  makeSound() {
    const animal = this.createAnimal();
    animal.speak();
  }
}

class DogFactory extends AnimalFactory {
  createAnimal(): Animal {
    return new Dog();
  }
}

class CatFactory extends AnimalFactory {
  createAnimal(): Animal {
    return new Cat();
  }
}

export function runFactoryMethod() {
  new DogFactory().makeSound();
  new CatFactory().makeSound();
}
