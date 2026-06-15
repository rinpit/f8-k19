const menuItem = [
    "Trang Chủ",
    "Giới Thiệu",
    "Liên Hệ",
    "Dịch Vụ"
]

const app = document.querySelector("#app")

const nav = document.createElement("nav")
const ul = document.createElement("ul")

menuItem.forEach(item => {
    const li = document.createElement("li")

    li.textContent = item
    ul.appendChild(li)
})

nav.append(ul)
app.append(nav)