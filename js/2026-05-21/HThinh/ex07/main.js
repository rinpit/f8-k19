
const data = [
    { id: 1, name: "An", age: 20 },
    { id: 2, name: "Binh", age: 21 },
    { id: 3, name: "Chi", age: 22 }
]
const app = document.querySelector("#app")
const table = document.createElement("table")

const thead = document.createElement("thead")

thead.innerHTML = "<tr><th>ID</th><th>NAME</th><th>AGE</th></tr>"

table.appendChild(thead)

const tbody = document.createElement("tbody")

data.forEach(d => {
    const tr = document.createElement("tr")
    tr.innerHTML = `<td>${d.id}</td><td>${d.name}</td><td>${d.age}</td>`
    tbody.appendChild(tr)
})
table.appendChild(tbody)
app.appendChild(table)


