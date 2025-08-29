import React, { useContext, useEffect, useState } from "react"
import { Layout } from "./common/Layout"
import { Link } from "react-router-dom"
import ProductImg from "../assets/images/Mens/six.jpg"
import { CartContext } from "./context/Cart"
import { apiUrl, userToken } from "./common/http"
import { toast } from "react-toastify"
import Loader from "./common/Loader"

function Cart() {
  const [shippingCharge, setShippingCharge] = useState(-1)
  const [loading, setLoading] = useState(false)
  const { cart, subtotal, updateCartItem, deleteCartItem, getQty } =
    useContext(CartContext)

  const [qty, setQty] = useState({})
  const handleQty = (e, itemId) => {
    const newQty = e.target.value
    setQty((prev) => ({ ...prev, [itemId]: newQty }))
    updateCartItem(itemId, newQty)
  }

  const fetchShippingCharge = async () => {
    setLoading(true)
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
    setLoading(false)
  }

  useEffect(() => {
    fetchShippingCharge()
  }, [])

  return (
    <Layout>
      <div className="container pb-5 ">
        <div className="row">
          <div className="col-md-12">
            <nav aria-label="breadcrumb" className="py-4">
              <ol className="breadcrumb">
                <li className="breadcrumb-item">
                  <Link to="/">Home</Link>
                </li>
                <li className="breadcrumb-item active" aria-current>
                  Cart
                </li>
              </ol>
            </nav>
          </div>
          <div className="col-md-12">
            <h2 className="border-bottom pb-3">Cart</h2>
            <table className="table">
              <tbody>
                {cart.length == 0 && (
                  <tr>
                    <td align="center" height={200} valign="middle" colSpan={4}>
                      Your Cart is empty
                    </td>
                  </tr>
                )}
                {cart &&
                  cart.map((item) => (
                    <tr key={item.id}>
                      <td width={100}>
                        <img src={item.image_url} alt="" width={80} />
                      </td>
                      <td width={600}>
                        <h4>{item.title}</h4>
                        <div className="d-flex align-items-center pt-3">
                          <span>{item.price}</span>
                          <div className="ps-3">
                            {item.size && (
                              <button className="btn btn-size">
                                {item.size}
                              </button>
                            )}
                          </div>
                        </div>
                      </td>
                      <td valign="middle">
                        <input
                          type="number"
                          min={1}
                          max={10}
                          className="form-control"
                          value={qty[item.id] || item.quantity}
                          style={{ width: "100px " }}
                          onChange={(e) => handleQty(e, item.id)}
                        />
                      </td>
                      <td valign="middle">
                        <a href="#" onClick={() => deleteCartItem(item.id)}>
                          <svg
                            xmlns="http://www.w3.org/2000/svg"
                            width="20"
                            height="20"
                            fill="currentColor"
                            className="bi bi-trash3"
                            viewBox="0 0 16 16"
                          >
                            <path d="M6.5 1h3a.5.5 0 0 1 .5.5v1H6v-1a.5.5 0 0 1 .5-.5M11 2.5v-1A1.5 1.5 0 0 0 9.5 0h-3A1.5 1.5 0 0 0 5 1.5v1H1.5a.5.5 0 0 0 0 1h.538l.853 10.66A2 2 0 0 0 4.885 16h6.23a2 2 0 0 0 1.994-1.84l.853-10.66h.538a.5.5 0 0 0 0-1zm1.958 1-.846 10.58a1 1 0 0 1-.997.92h-6.23a1 1 0 0 1-.997-.92L3.042 3.5zm-7.487 1a.5.5 0 0 1 .528.47l.5 8.5a.5.5 0 0 1-.998.06L5 5.03a.5.5 0 0 1 .47-.53Zm5.058 0a.5.5 0 0 1 .47.53l-.5 8.5a.5.5 0 1 1-.998-.06l.5-8.5a.5.5 0 0 1 .528-.47M8 4.5a.5.5 0 0 1 .5.5v8.5a.5.5 0 0 1-1 0V5a.5.5 0 0 1 .5-.5" />
                          </svg>
                        </a>
                      </td>
                    </tr>
                  ))}
              </tbody>
            </table>
          </div>
        </div>
        {cart.length > 0 && (
          <div className="row justify-content-end">
            <div className="col-md-3">
              {shippingCharge > -1 ? ( // -1 because shipping charge could be free (0)
                <>
                  <div className="d-flex justify-content-between border-bottom pb-2">
                    <div>Subtotal</div>
                    <div>${subtotal()}</div>
                  </div>
                  <div className="d-flex justify-content-between border-bottom py-2">
                    <div>Shipping</div>
                    <div>${shippingCharge}</div>
                  </div>
                  <div className="d-flex justify-content-between border-bottom py-2">
                    <div>Grand Total</div>
                    <div>${subtotal() + shippingCharge}</div>
                  </div>
                  <div className="d-flex justify-content-end py-3">
                    <Link
                      to="/checkout"
                      className={`btn btn-primary ${loading ? "disabled" : ""}`}
                    >
                      {!loading ? "Proceed To Checkout" : "Checking..."}
                    </Link>
                  </div>
                </>
              ) : (
                <Loader />
              )}
            </div>
          </div>
        )}
      </div>
    </Layout>
  )
}

export default Cart
