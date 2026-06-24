
const body = document.querySelector("body")
const btn = document.querySelector("#theme-toggle")


btn.addEventListener('click', function () {
    // Thay đổi Class của Body: JavaScript có một công cụ rất mạnh là element.classList.toggle('ten-class'). Nó sẽ tự động kiểm tra: nếu body chưa có class dark-mode thì nó sẽ thêm vào; nếu có rồi thì nó sẽ xóa đi.
    body.classList.toggle("dark-mode")
    // Thay đổi nội dung nút bấm: Dùng câu lệnh điều kiện if / else để kiểm tra. Nếu body đang có class dark-mode (kiểm tra bằng body.classList.contains('dark-mode')), bạn sẽ đổi chữ của nút thành "Chuyển sang chế độ Sáng" bằng .textContent. Ngược lại thì đổi thành "Chuyển sang chế độ Tối".
    if (body.classList.contains('dark-mode')) {
        btn.textContent = "Chuyển sang chế độ Sáng"
    } else {
        btn.textContent = "Chuyển sang chế độ Tối"
    }
})
