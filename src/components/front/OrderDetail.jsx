import React from "react"
import { Link, Outlet, useParams } from "react-router-dom"
import Sidebar from "../../components/common/UserSidebar"
import { apiUrl, userToken } from "../common/http"
import Nostate from "../common/Nostate"
import Loader from "../common/Loader"
import { useEffect, useState } from "react"
import { Layout } from "../common/Layout"
import UserSidebar from "../../components/common/UserSidebar"

function OrderDetail() {
  const params = useParams()
  const [order, setOrder] = useState([])
  const [loader, setLoader] = useState(false)
  const fetchOrder = async () => {
    setLoader(true)
    const res = await fetch(`${apiUrl}/order/${params.id}`, {
      method: "GET",
      headers: {
        "Content-type": "application/json",
        Accept: "application/json",
        Authorization: `Bearer ${userToken()}`,
      },
    })

    const result = await res.json()
    setLoader(false)
    setOrder(result.data)
  }

  useEffect(() => {
    fetchOrder()
  }, [])
  return (
    <Layout>
      <div className="container">
        <div className="row">
          <div className="d-flex justify-content-between mt-5 pb-3">
            <h4 className="h4 pb-0 mb-0">Orders</h4>
          </div>
          <div className="col-md-3">
            <UserSidebar />
          </div>
          <div className="col-md-9">
            <div className="card shadow">
              <div className="card-body p-4">
                <div className="card-body p-4">
                  {loader && <Loader />}
                  {!loader && !order && <Nostate title="Order not found" />}
                  {!loader && order && (
                    <div className="row">
                      <div className="col-md-4">
                        <h3>Order ID: {order.id}</h3>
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
                      </div>
                      <div className="col-md-4">
                        <div className="text-secondary">Date</div>
                        <div className="pt-2">{order.created_at}</div>
                      </div>
                      <div className="col-md-4">
                        <div className="text-secondary">Payment Status</div>
                        <div className="pt-2">
                          {order.payment_status == "paid" ? (
                            <span className="badge bg-success">Paid</span>
                          ) : (
                            <span className="badge bg-danger">Not Paid</span>
                          )}
                        </div>
                      </div>
                      <div className="row">
                        <div className="col-md-4">
                          <div className="py-5">
                            <strong>{order.name}</strong>
                            <div>{order.email}</div>
                            <div>{order.mobile}</div>
                            <div>
                              {order.address}, {order.city}, {order.state}{" "}
                              {order.zip}
                            </div>
                          </div>
                        </div>
                        <div className="col-md-4">
                          <div className="text-secondary pt-5">
                            Payment Method
                          </div>
                          <div>COD</div>
                        </div>
                      </div>
                      <div className="row">
                        <h3 className="pb-2">
                          <strong>Items</strong>
                        </h3>
                        <div className="row justify-content-end">
                          <div className="col-lg-12">
                            {order.order_items &&
                              order.order_items.length > 0 &&
                              order.order_items.map((item) => (
                                <div
                                  className="d-flex justify-content-between border-bottom pb-2 mb-2"
                                  key={`item-${item.id}`}
                                >
                                  <div className="d-flex">
                                    <img
                                      width="70"
                                      className="me-3"
                                      src={item.product.image_url}
                                      alt={item.title}
                                    />
                                    <div className="d-flex flex-column">
                                      <div className="mb-2">
                                        <span>{item.title}</span>
                                      </div>
                                      <div>
                                        {item.size && (
                                          <button className="btn btn-size">
                                            {item.size}
                                          </button>
                                        )}
                                      </div>
                                    </div>
                                  </div>
                                  <div className="d-flex">
                                    <div>x {item.quantity}</div>
                                    <div className="ps-3">${item.price}</div>
                                  </div>
                                </div>
                              ))}
                          </div>
                        </div>
                        <div className="row justify-content-end">
                          <div className="col-lg-12">
                            <div className="d-flex  justify-content-between border-bottom pb-2 mb-2">
                              <div>Subtotal</div>
                              <div>${order.subtotal}</div>
                            </div>
                            <div className="d-flex  justify-content-between border-bottom pb-2 mb-2">
                              <div>Shipping</div>
                              <div>${order.shipping}</div>
                            </div>
                            <div className="d-flex  justify-content-between border-bottom pb-2 mb-2">
                              <div>
                                <strong>Grand Total</strong>
                              </div>
                              <div>${order.grand_total}</div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  )
}

export default OrderDetail
