import { createContext, useState } from "react"

export const CartContext = createContext()
export const CartProvider = ({ children }) => {
  const [cart, setCart] = useState(
    JSON.parse(localStorage.getItem("cart")) || []
  )

  const addToCart = (product, size = null) => {
    let updateCart = [...cart]
    let findProduct = null

    if (size == null) {
      findProduct = updateCart.find((item) => {
        return item.product_id == product.id
      })
    } else {
      console.log("buscando el product con size")
      findProduct = updateCart.find((item) => {
        return item.product_id == product.id && item.size == size
      })
    }

    if (findProduct == null) {
      console.log("registrando el rpoducto en el cart")
      updateCart.push({
        id: `${product.id}-${crypto.randomUUID()}`,
        product_id: product.id,
        size: size,
        title: product.title,
        price: product.price,
        quantity: 1,
        image_url: product.image_url,
      })
    } else {
      updateCart = updateCart.map((item) =>
        item.product_id == product.id && item.size == size
          ? { ...item, quantity: item.quantity + 1 }
          : item
      )
    }

    setCart(updateCart)
    localStorage.setItem("cart", JSON.stringify(updateCart))
  }
  const shipping = () => {
    return 0
  }

  const subtotal = () => {
    let subtotal = 0
    cart.map((item) => {
      subtotal += item.quantity * item.price
    })

    return subtotal
  }

  const grandTotal = () => {
    return subtotal() + shipping()
  }

  return (
    <CartContext.Provider
      value={{ cart, setCart, addToCart, grandTotal, shipping, subtotal }}
    >
      {children}
    </CartContext.Provider>
  )
}
