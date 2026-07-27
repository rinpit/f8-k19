import { useState } from "react"
import { v4 as uuidv4 } from 'uuid'
function App() {

    // 1. Khai báo state riêng lẻ cho từng input
    const [name, setName] = useState("");
    const [age, setAge] = useState("");
    const [address, setAddress] = useState("");

    // 2. State danh sách thành viên
    const [membersList, setMembersList] = useState([]);

    const onClickBtn = () => {
        // Tạo member mới từ 3 state riêng biệt
        const newMember = {
            id: uuidv4(),
            name: name,
            age: age,
            address: address
        };

        // Cập nhật danh sách (Immutability)
        setMembersList([...membersList, newMember]);

        // Reset lại ô input sau khi thêm thành công
        setName("");
        setAge("");
        setAddress("");
    };

    return (
        <>
            <input placeholder="name" type="text" onChange={(e) => setName(e.target.value)} />
            <br />
            <input placeholder="age" type="text" onChange={(e) => setAge(e.target.value)} />
            <br />
            <input placeholder="address" type="text" onChange={(e) => setAddress(e.target.value)} />
            <br />
            <button onClick={onClickBtn}>SAVE</button>

            <hr />
            {/* Hiển thị bảng */}
            <table border="1" cellPadding="8">
                <thead>
                    <tr>
                        <th>ID</th>
                        <th>Name</th>
                        <th>Age</th>
                        <th>Address</th>
                    </tr>
                </thead>
                <tbody>
                    {membersList.map((item) => (
                        <tr key={item.id}>
                            <td>{item.id}</td>
                            <td>{item.name}</td>
                            <td>{item.age}</td>
                            <td>{item.address}</td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </>
    )
}
export default App
