/**
 * OOP
 */
class Animal {
    // attributes
    public name: string = "test"

    // constructor
    constructor() {
        // console.log("name", this.name)
        this.name = "test 2"

    }

    // methods
    go() {
        console.log("the animal is going")
    }
}
// instance
// Từ một đối tượng, có thể tạo ra nhiều instance khác nhau
const cat = new Animal()
const dog = new Animal()

// cat.name = "cat"
// console.log(cat.name)
// console.log(dog.name)



// cat.go()






















// =========================================================
// class Person {
//     go() {
//         console.log("the person is going")
//     }
// }
// const men = new Person()
// men.go()





























