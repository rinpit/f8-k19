import { login } from "../../plugins/api.js"

const onLogin = async () => {
    const username = document.querySelector("#username").value
    const password = document.querySelector("#password").value

    // console.log(username, password)
    const response = await login(username, password)

    const { accessToken, refreshToken } = response

    localStorage.setItem("accessToken", accessToken)
    localStorage.setItem("refreshToken", refreshToken)
    window.location.href = "http://127.0.0.1:5500/js/day29/pages/home/index.html"

}


const button = document.querySelector("button")
button.addEventListener("click", onLogin)