const products = [
    { name: "Laptop", price: 15000000 },
    { name: "Phone", price: 7000000 },
    { name: "Tablet", price: 70000000 }
]

const app = document.querySelector("#app")

const ul = document.createElement("ul")

products.forEach(p => {
    const li = document.createElement("li")
    li.textContent = `${p.name} - ${p.price.toLocaleString()}đ`
    ul.append(li)
})

app.append(ul)


