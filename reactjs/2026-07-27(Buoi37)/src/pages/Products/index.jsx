import { useEffect, useState } from 'react'
// import '../App.css'
import api from '../../plugins/axios'
import HeaderComponent from '../../components/HeaderComponent'
import ProductCard from '../../components/ProductCard'

function Products() {
    const [products, setProducts] = useState([])

    const [cartCount, setCartCount] = useState(0)
    const [productsInCart, setProductsInCart] = useState([])



    const getProducts = async () => {
        const { data } = await api.get('products')
        setProducts(data)
        // console.log(data)
    }

    const handleAddToCart = (product) => {
        setCartCount((prevCount) => prevCount + 1)
    }

    const onAddToCart = (productId) => {
        if (productsInCart.includes(productId)) return
        setProductsInCart([...productsInCart, productId])
    }

    useEffect(() => {
        getProducts()
    }, [])
    return (
        <>
            <HeaderComponent productsInCart={productsInCart} />

            <main className="container">
                <h1>Products</h1>

                <div className="product-grid">
                    {products.map((p) => (
                        <ProductCard product={p} onClickAddToCart={onAddToCart} key={p.id} />
                    ))}
                </div>
            </main>
        </>
    )
}

export default Products
