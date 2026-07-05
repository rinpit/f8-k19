import { get } from "../../plugins/api.js"

const getProfile = async () => {
    const profile = await get("auth/me")
    console.log(profile)
}

const init = async () => {
    const accessToken = localStorage.getItem("accessToken")
    const refreshToken = localStorage.getItem("refreshToken")

    if (!accessToken || !refreshToken) {
        window.location.href = "http://127.0.0.1:5500/js/day29/pages/login/index.html"
    }

    await getProfile()
}
init()
