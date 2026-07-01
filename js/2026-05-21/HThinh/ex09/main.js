const images = [
    "https://picsum.photos/200/300?random=1",
    "https://picsum.photos/200/300?random=2",
    "https://picsum.photos/200/300?random=3",
    "https://picsum.photos/200/300?random=4",

]

const app = document.querySelector("#app")
// console.log(app)
// console.dir(app)
// console.log(app.outerHTML)
const gallery = document.createElement("div")


// gallery.setAttribute("style", "display: flex; gap: 10px")

// images.forEach(image => {
//     const img = document.createElement("img")
//     img.setAttribute("src", image)
//     img.setAttribute("width", "200")
//     img.setAttribute("height", "300")
//     img.setAttribute("style", "object-fit: cover")

//     gallery.append(img)


// })

gallery.style.display = "flex"
gallery.style.gap = "10px"



images.forEach(src => {
    const img = document.createElement("img")

    img.src = src
    img.width = 200
    img.height = 300
    img.style.objectFit = "cover"

    gallery.append(img)
})
app.append(gallery)