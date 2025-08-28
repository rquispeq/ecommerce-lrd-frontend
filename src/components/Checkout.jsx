import { useContext, useEffect, useState } from "react"
import { Layout } from "./common/Layout"
import { Link } from "react-router-dom"
import { CartContext } from "./context/Cart"
import { apiUrl, userToken } from "./common/http"
import { toast } from "react-toastify"
import { loadStripe } from "@stripe/stripe-js"
import {
  CheckoutProvider,
} from "@stripe/react-stripe-js"
import CheckoutForm from "./CheckoutForm"
import { ENV } from "../config/env"

function Checkout() {
  const [shippingCharge, setShippingCharge] = useState(0)
  const [order, setOrder] = useState(null)
  const { cart, subtotal, getQty } = useContext(CartContext)

  const stripePromise = loadStripe(ENV.STRIPE_PUBLIC_KEY)

  const fetchClientSecret = async () => {
    console.log("order sent to checkout session", order)
    const data = {
      order_id: order
    }
    return await fetch(`${apiUrl}/create-stripe-checkout-session`, {
      method: "POST",
      headers: {
        Accept: "application/json",
        "Content-type": "application/json",
        Authorization: `Bearer ${userToken()}`,
      },
      body: JSON.stringify(data)
    })
      .then((response) => response.json())
      .then((json) => {
        console.log(json.client_secret)
        return json.client_secret
      })
  }

  const fetchShippingCharge = async () => {
    const res = await fetch(`${apiUrl}/get-shipping`, {
      method: "GET",
      headers: {
        "Content-type": "application/json",
        Accept: "application/json",
        Authorization: `Bearer ${userToken()}`,
      },
    })
    const result = await res.json()
    if (res.status == 200) {
      setShippingCharge(result.data.shipping_charge * getQty())
    } else {
      toast.error("Something went wrong")
    }
  }

  const saveOrder = async () => {
      const newFormData = {
        grand_total: subtotal() + shippingCharge,
        subtotal: subtotal(),
        shipping: shippingCharge,
        discount: 0,
        payment_status: 'not paid',
        status: "pending",
        cart: cart,
        payment_method:"cod",
        name: 'Unnamed',
        email: "No value",
        mobile: "No value",
        address: "No value",
        city: "No value",
        state: "No value",
        zip: "No value"
      }
  
      const res = await fetch(`${apiUrl}/order`, {
        method: "POST",
        headers: {
          "Content-type": "application/json",
          Accept: "application/json",
          Authorization: `Bearer ${userToken()}`,
        },
        body: JSON.stringify(newFormData),
      })
  
      const result = await res.json()
  
      if (res.status != 201) {
        console.log("error al crear la order", result)
      } else {
        setOrder(result.id)
        // localStorage.removeItem("cart")
        // setCart([])
      }
    }

  useEffect(() => {
    fetchShippingCharge()
    saveOrder()
  }, [])

  return (
    order && <CheckoutProvider stripe={stripePromise} options={{ fetchClientSecret }}>
      <Layout>
        <div className="container">
          <div className="row">
            <div className="col-md-12">
              <nav aria-label="breadcrumb" className="py-4">
                <ol className="breadcrumb">
                  <li className="breadcrumb-item">
                    <Link to="/">Home</Link>
                  </li>
                  <li className="breadcrumb-item active" aria-current>
                    Checkout
                  </li>
                </ol>
              </nav>
            </div>
          </div>
          <CheckoutForm orderId={order} />
        </div>
      </Layout>
    </CheckoutProvider>
  )
}

export default Checkout
