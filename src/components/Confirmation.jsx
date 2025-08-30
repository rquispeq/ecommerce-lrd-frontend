import React, { useContext, useEffect, useState } from "react"
import { Layout } from "./common/Layout"
import Sidebar from "./common/Sidebar"
import { Link, useParams, useSearchParams } from "react-router-dom"
import { apiUrl, userToken } from "./common/http"
import { toast } from "react-toastify"
import { CartContext } from "./context/Cart"
function Confirmation() {
  const params = useParams()
  const [searchParams] = useSearchParams()
  const [order, setOrder] = useState(null)
  const [loading, setLoading] = useState(true)
  const {setCart} = useContext(CartContext)
  const fetchOrder = async () => {
    const idOrder = params.id
    const res = await fetch(`${apiUrl}/order/${idOrder}`, {
      method: "GET",
      headers: {
        "Content-type": "application/json",
        Accept: "application/json",
        Authorization: `Bearer ${userToken()}`,
      },
    })
    const result = await res.json()

    if (!res.ok) {
      toast.error(result.message)
    }

    if (res.ok) {
      setOrder(result.data)
      if (result.data.payment_method == "stripe") {
        await updateDataStripe()
      }
    }
    setLoading(false)
  }

  const updateDataStripe = async () => {
    console.log("consultando el pago en stripe")
    const responseStripe = await fetch(
      `${apiUrl}/validate-checkout-session?session_id=${searchParams.get(
        "session_id"
      )}`,
      {
        method: "GET",
        headers: {
          "Content-type": "application/json",
          Accept: "application/json",
          Authorization: `Bearer ${userToken()}`,
        },
      }
    )
    const resultStripe = await responseStripe.json()
    setOrder(resultStripe.order)
  }


  useEffect(() => {
    localStorage.removeItem("cart")
    setCart([])
    fetchOrder()
  }, [])
  return (
    <Layout>
      <div className="container py-5">
        {loading && (
          <div className="text-center py-5">
            <div className="spinner-border" role="status">
              <span className="visually-hidden">Loading...</span>
            </div>
          </div>
        )}
        {!loading && order && (
          <div>
            <div className="row">
              <h1 className="text-center fw-bold text-success">Thank You!</h1>
              <p className="text-muted text-center">
                Your order has been successfully placed.
              </p>
            </div>
            <div className="card shadow">
              <div className="card-body">
                <h3 className="fw-bold">Order Summary</h3>
                <hr />
                <div className="row">
                  <div className="col-6">
                    <p>
                      <strong>Order ID: </strong> #{order.id}
                    </p>
                    <p>
                      <strong>Date: </strong>
                      {order.created_at}
                    </p>
                    <p>
                      <strong>Status: </strong>
                      {order.status == "pending" && (
                        <span className="badge bg-warning"> Pending </span>
                      )}
                      {order.status == "shipped" && (
                        <span className="badge bg-warning"> Shipped </span>
                      )}
                      {order.status == "delivered" && (
                        <span className="badge bg-success"> Delivered </span>
                      )}
                      {order.status == "cancelled" && (
                        <span className="badge bg-danger"> Cancelled </span>
                      )}
                    </p>
                    <p>
                      <strong>Payment Method: </strong>
                      {order.payment_method == "cod" ? "COD" : "Stripe"}
                    </p>
                    {order.payment_method == "stripe" && (
                      <p>
                        <strong>Payment Status: </strong>
                        {order.payment_status == "paid" && (
                          <span className="badge bg-success">Paid</span>
                        )}
                        {order.payment_status == "not paid" && (
                          <span className="badge bg-danger">Not Paid</span>
                        )}
                      </p>
                    )}
                  </div>
                  <div className="col-6">
                    <p>
                      <strong>Customer: </strong> {order.name}
                    </p>
                    <p>
                      <strong>Address: </strong> {order.address}, {order.city},{" "}
                      {order.state} {order.zip}
                    </p>
                    <p>
                      <strong>Contact: </strong>
                      {order.mobile}
                    </p>
                  </div>
                </div>
                <div className="row">
                  <div className="col-12">
                    <table className="table-striped table-bordered table">
                      <thead className="bg-light">
                        <tr>
                          <th>Item</th>
                          <th>Quantity</th>
                          <th width={150}>Price</th>
                          <th width={150}>Total</th>
                        </tr>
                      </thead>
                      <tbody>
                        {order.order_items &&
                          order.order_items.map((item) => (
                            <tr>
                              <td>{item.name}</td>
                              <td>{item.quantity}</td>
                              <td>${item.unit_price}</td>
                              <td>${item.unit_price * item.quantity}</td>
                            </tr>
                          ))}
                      </tbody>
                      <tfoot>
                        <tr>
                          <td className="text-end fw-bold" colSpan={3}>
                            Subtotal
                          </td>
                          <td>${order.subtotal}</td>
                        </tr>
                        <tr>
                          <td className="text-end fw-bold" colSpan={3}>
                            Shipping
                          </td>
                          <td>${order.shipping}</td>
                        </tr>
                        <tr>
                          <td className="text-end fw-bold" colSpan={3}>
                            Grand Total
                          </td>
                          <td>${order.grand_total}</td>
                        </tr>
                      </tfoot>
                    </table>
                  </div>
                  <div className="text-center">
                    <Link className="btn btn-primary" to={`/order/details/${order.id}`}>
                      View Order Details
                    </Link>
                    <Link to={"/"} className="btn btn-outline-secondary ms-2">
                      Continue Shopping
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
        {!loading && !order && (
          <div className="row">
            <h1 className="text-center fw-bold text-danger">Order Not Found</h1>
          </div>
        )}
      </div>
    </Layout>
  )
}

export default Confirmation
