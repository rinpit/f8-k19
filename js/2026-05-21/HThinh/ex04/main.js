const students = ["An", "Binh", "Chi", "Dung"]

const app = document.querySelector("#app")


const ul = document.createElement("ul")
students.forEach(s => {
    const li = document.createElement("li")
    // li.innerText = s
    li.textContent = s
    ul.append(li)
})

app.append(ul)