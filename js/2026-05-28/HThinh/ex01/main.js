const getProducts = async () => {
    try {
        const response = await fetch("https://fakestoreapi.com/products")
        const data = await response.json()
        // console.log(data)
        return data
    } catch (error) {
        // console.log(error)
        alert("get data failed")
    }
}

// getProducts()

const renderProductCard = (product) => {
    // console.log(product)

    const cardContainer = document.createElement("div")
    cardContainer.classList = "product-item"
    cardContainer.setAttribute("data-id", product.id)


    const prodItemImg = document.createElement("div")
    prodItemImg.classList = "product-item-img"

    const prodImg = document.createElement("img")
    prodImg.setAttribute("src", product.image)


    prodItemImg.append(prodImg)


    const prodItemTitle = document.createElement("p")
    prodItemTitle.classList = "product-item-title"
    prodItemTitle.innerText = product.title



    const prodItemStar = document.createElement("p")
    prodItemStar.classList = "product-item-star"

    const prodItemStarIcon = document.createElement("i")
    prodItemStarIcon.classList = "fa-solid fa-star"

    const prodItemStarRate = document.createElement("span")
    prodItemStarRate.innerText = product.rating.rate

    const prodItemStarStar = document.createElement("span")
    prodItemStarStar.classList = "quantity-star"
    prodItemStarStar.innerText = product.rating.count

    prodItemStar.append(prodItemStarIcon)
    prodItemStar.append(prodItemStarRate)
    prodItemStar.append(prodItemStarStar)



    const prodItemFooter = document.createElement("div")
    prodItemFooter.classList = "product-item-footer"


    const prodItemPrice = document.createElement("p")
    prodItemPrice.classList = "product-item-price"
    prodItemPrice.innerText = product.price

    const prodItemButton = document.createElement("button")
    prodItemButton.setAttribute("title", "Thêm vào giỏ hàng")
    prodItemButton.setAttribute("class", "btn-cart")

    const prodItemButtonIcon = document.createElement("i")
    prodItemButtonIcon.classList = "bi bi-cart2"

    prodItemButton.append(prodItemButtonIcon)
    prodItemFooter.append(prodItemPrice)
    prodItemFooter.append(prodItemButton)


    // 
    cardContainer.append(prodItemImg)
    cardContainer.append(prodItemTitle)
    cardContainer.append(prodItemStar)
    cardContainer.append(prodItemFooter)

    return cardContainer
}

const renderProductList = async (products) => {
    // const products = await getProducts()

    const productList = document.querySelector(".product-list")
    // ✨ QUAN TRỌNG: Xóa các sản phẩm cũ trước khi thêm sản phẩm mới
    productList.innerHTML = "";

    products.forEach(product => {
        productList.append(renderProductCard(product))
    });
}

// renderProductList()


const renderCategoryList = (categories, onClick) => {
    const sidebarContent = document.querySelector(".sidebar-content")

    categories.forEach(category => {
        const categoriesItem = document.createElement("div")
        categoriesItem.classList = "categorie-item active"
        categoriesItem.innerText = category

        categoriesItem.addEventListener("click", () => {
            onClick(category)
        })


        sidebarContent.append(categoriesItem)
    })
}



const init = async () => {
    const products = await getProducts()

    let categoryNames = products.map(p => p.category)
    categoryNames = new Set(categoryNames)
    categoryNames = Array.from(categoryNames)


    // const onClickCategory = (categoryName) => {
    //     console.log(categoryName)
    // }


    renderCategoryList(categoryNames, (categoryName) => {
        // console.log(categoryName)

        // LỌC SẢN PHẨM: Chỉ lấy những sản phẩm có category trùng với category được click
        const filteredProducts = products.filter(p => p.category === categoryName)

        // RENDER LẠI: Gọi hàm render để cập nhật lại giao diện với danh sách đã lọc
        renderProductList(filteredProducts)
    })
}
init()
