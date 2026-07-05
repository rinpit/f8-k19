
const API_URL = "https://dummyjson.com"

const getNewAccessToken = async () => {
    const refreshToken = localStorage.getItem("refreshToken")
    if (!accessToken) {
        alert("get data failed")
        return
    }
    try {
        const response = await fetch(`${API_URL}/auth/refresh}`, {
            method: "POST",
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({ refreshToken: refreshToken }),
        })
        const data = await response.json()

        const { accessToken, refreshToken } = data

        localStorage.setItem("accessToken", accessToken)
        localStorage.setItem("refreshToken", refreshToken)

    } catch (error) {
        alert("post data failed")
    }
}

const login = async (username, password) => {
    try {
        const response = await fetch(`${API_URL}/auth/login`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify({ username, password })
        }
        )

        return await response.json()
    } catch {
        await getNewAccessToken()
    }
}

const post = async (endpoind, body) => {
    const accessToken = localStorage.getItem("accessToken")

    if (!accessToken) {
        alert("get data failed")
        return
    }
    try {
        const response = await fetch(`${API_URL}/${endpoind}`, {
            method: "POST",
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${accessToken}`,
            },
            body: JSON.stringify(body),
        })

        return await response.json()
    } catch (error) {
        await getNewAccessToken()
    }
}



const get = async (endpoind) => {
    const accessToken = localStorage.getItem("accessToken")

    if (!accessToken) {
        alert("get data failed")
        return
    }
    try {
        const response = await fetch(`${API_URL}/${endpoind}`, {
            method: 'GET',
            headers: {
                'Authorization': `Bearer ${accessToken}`,
            },
        })

        return await response.json()
    } catch (error) {
        await getNewAccessToken()

    }
}

export {
    post, get, login
}
