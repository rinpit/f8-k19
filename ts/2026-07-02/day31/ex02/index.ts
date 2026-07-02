/**
 * OOP
 */
class Animal {
    private id: number
    public name: string

    constructor(id: number, name: string) {
        this.id = id
        this.name = name
    }

    go() {
        console.log("the animal is going")
    }

    public getName(): string {
        return this.name
    }

    public getId(): number {
        return this.id
    }

    public setName(newName: string) {
        this.name = newName
    }

    public getInfo(): string {
        return `id = ${this.id}, name = ${this.name}`
    }
}


const cat = new Animal(2, "Cat")
console.log(cat.getInfo())










