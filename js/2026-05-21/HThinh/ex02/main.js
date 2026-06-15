const categories = ["home", "products", "customers"]


const app = document.querySelector("#app")


const ulElement = document.createElement("ul")

categories.forEach(c => {
    const liElement = document.createElement("li")
    liElement.innerText = c
    ulElement.append(liElement)
})
app.append(ulElement)