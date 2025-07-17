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
      findProduct = updateCart.find((item) => {
        return item.product_id == product.id && item.size == size
      })
    }

    if (findProduct == null) {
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

  const updateCartItem = (itemId, newQty) => {
    let updatedCart = [...cart]
    updatedCart = updatedCart.map((item) =>
      item.id == itemId ? { ...item, quantity: newQty } : item
    )
    setCart(updatedCart)
    localStorage.setItem("cart", JSON.stringify(updatedCart))
  }

  const deleteCartItem = (itemId) => {
    const newCart = cart.filter((item) => item.id != itemId)
    setCart(newCart)
    localStorage.setItem("cart", JSON.stringify(newCart))
  }

  const getQty = () => {
    let qty = 0
    cart.map((item) => (qty += parseInt(item.quantity)))
    return qty
  }

  return (
    <CartContext.Provider
      value={{
        cart,
        setCart,
        addToCart,
        grandTotal,
        shipping,
        subtotal,
        updateCartItem,
        deleteCartItem,
        getQty,
      }}
    >
      {children}
    </CartContext.Provider>
  )
}
