export class Key {
  private signature: number

  constructor() {
    this.signature = Math.random()
  }

  getSignature(): number {
    return this.signature
  }
}

export class Person {
  private key: Key

  constructor(key: Key) {
    this.key = key
  }

  getKey(): Key {
    return this.key
  }
}

export abstract class House {
  protected door = false
  protected key: Key
  protected tenants: Person[] = []

  constructor(key: Key) {
    this.key = key
  }

  comeIn(person: Person): void {
    if (this.door) {
      this.tenants.push(person)
    }
  }

  getTenantsCount(): number {
    return this.tenants.length
  }

  isDoorOpen(): boolean {
    return this.door
  }

  abstract openDoor(key: Key): void
}

export class MyHouse extends House {
  openDoor(key: Key): void {
    if (this.key.getSignature() === key.getSignature()) {
      this.door = true
    }
  }
}

const key = new Key()
const person = new Person(key)
const house = new MyHouse(key)

house.openDoor(person.getKey())
house.comeIn(person)

export const result = {
  doorIsOpen: house.isDoorOpen(),
  tenantsCount: house.getTenantsCount(),
}
