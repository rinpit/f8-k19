const skills = ["HTML", "CSS", "JavaScript", "React", "NodeJS"]


const app = document.querySelector("#app")

const form = document.createElement("form")

// skills.forEach(s => {
//     const input = document.createElement("input")
//     const label = document.createElement("label")

//     // input.type = "checkbox"
//     input.setAttribute("type", "checkbox")
//     input.value = s

//     // đưa checkbox vào label
//     label.append(input)
//     label.append(` ${s}`)

//     form.appendChild(label)

//     form.appendChild(document.createElement("br"))

// })

skills.forEach(s => {
    const input = document.createElement("input")
    const label = document.createElement("label")

    input.setAttribute("type", "checkbox")
    input.setAttribute("value", s.toLowerCase())
    input.setAttribute("id", s.toLowerCase())
    input.setAttribute("name", s.toLowerCase())

    label.setAttribute("for", s.toLowerCase())
    label.textContent = s

    form.append(input)
    form.append(label)
    form.append(document.createElement("br"))
})
console.log(app)
app.appendChild(form)