const container = document.querySelector("#container")


const userInput = document.querySelector("#userInput")
const btn = document.querySelector("#btn")
const result = document.querySelector("#result")

btn.addEventListener('click', function () {
    const userText = userInput.value
    console.log(userText)
    result.textContent = userText
});

