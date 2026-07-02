
interface PersonI {
    name: string;
    age: number;
}

interface EmployeeI extends PersonI { }

const person: PersonI = {
    name: "John",
    age: 20,
}

// console.log(person)

const employee: EmployeeI = {
    name: "Jane",
    age: 30,
}

// console.log(employee)

const employees: EmployeeI[] = [
    {
        name: "Alice",
        age: 25,
    },
    {
        name: "Bob",
        age: 35,
    },
    {
        name: "Charlie",
        age: 40,
    }
]
/**
 * Hàm tìm nhân viên lớn tuổi nhất sử dụng vòng lặp thông thường
 */
/**
 * Hàm tìm nhân viên lớn tuổi nhất
 * @param empList Mảng các nhân viên truyền vào
 * @returns Nhân viên lớn tuổi nhất hoặc undefined nếu mảng rỗng
 */
function getOldestEmployee(empList: EmployeeI[]): EmployeeI | undefined {
    // 1. Kiểm tra điều kiện biên (mảng rỗng)
    if (empList.length === 0) {
        return undefined;
    }

    // 2. Khởi tạo biến tạm chứa nhân viên đầu tiên làm "chuẩn" lớn tuổi nhất
    let oldest = empList[0];

    // 3. Duyệt qua các nhân viên còn lại trong mảng
    for (const currentEmp of empList) {
        // Nếu tìm thấy ai có số tuổi lớn hơn người đang giữ kỷ lục
        if (currentEmp.age > oldest.age) {
            oldest = currentEmp; // Cập nhật lại người lớn tuổi nhất
        }
    }

    // 4. Trả về kết quả cuối cùng
    return oldest;
}

// Sử dụng hàm
const result = getOldestEmployee(employees);
console.log(result); // Output: { name: "Charlie", age: 40 }
