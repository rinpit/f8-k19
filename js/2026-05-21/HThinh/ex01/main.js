// const h1E = document.getElementsByTagName('h1')

// console.log(h1E)



// const hEs = document.getElementsByClassName("heading")
// console.log(hEs)


// const hEId = document.getElementById("title")
// console.log(hEId)

// console.log(document.querySelector("h1"))

// console.log(document.querySelector("ul li:last-child"))
// console.log(document.querySelector("ul li"))
const homeE = document.querySelector("ul li:first-child")
// console.log(homeE.getAttribute("class"))

homeE.setAttribute("id", "hihi")
homeE.setAttribute("style", "color:red")

// homeE.innerText = "chao AnhEM"
// homeE.innerHTML = '<a href="https://youtube.com">YOUTUBE</a>'

const aEl = document.createElement("a")
aEl.innerText = "Youtube"
aEl.setAttribute("href", "https://youtube.com")

homeE.append(aEl)




const categories = ["home", "products", "customers"]





















