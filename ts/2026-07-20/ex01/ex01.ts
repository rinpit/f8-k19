class Animal {
    makeSound(): void {
        console.log("Tiếng động vật chung chung...");
    }
}

class Dog extends Animal {
    // Ghi đè phương thức của lớp cha
    makeSound(): void {
        console.log("Gâu gâu!");
    }
}

class Cat extends Animal {
    // Ghi đè phương thức của lớp cha
    makeSound(): void {
        console.log("Meo meo!");
    }
}

// Hàm nhận vào kiểu dữ liệu chung của lớp cha
function letAnimalSpeak(animal: Animal) {
    animal.makeSound(); // Tính đa hình quyết định hàm nào được gọi lúc chạy
}

letAnimalSpeak(new Dog()); // Output: Gâu gâu!
letAnimalSpeak(new Cat()); // Output: Meo meo!
