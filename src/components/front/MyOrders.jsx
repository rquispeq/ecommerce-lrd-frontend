import React, { useEffect, useState } from "react"
import { Link } from "react-router-dom"
import { Layout } from "../common/Layout"
import UserSidebar from "../common/UserSidebar"
import { apiUrl, userToken } from "../common/http"
import Nostate from "../common/Nostate"
import Loader from "../common/Loader"
function MyOrders() {
  const [orders, setOrders] = useState([])
  const [loader, setLoader] = useState(false)
  const fetchOrders = async () => {
    setLoader(true)
    const res = await fetch(`${apiUrl}/user/orders`, {
      method: "GET",
      headers: {
        "Content-type": "application/json",
        Accept: "application/json",
        Authorization: `Bearer ${userToken()}`,
      },
    })

    const result = await res.json()
    setLoader(false)

    if (res.ok) {
      setOrders(result.data)
    }
  }

  useEffect(() => {
    fetchOrders()
  }, [])
  return (
    <Layout>
      <div className="container">
        <div className="row">
          <div className="d-flex justify-content-between mt-5 pb-3">
            <h4 className="h4 pb-0 mb-0">My Orders</h4>
          </div>
          <div className="col-md-3">
            <UserSidebar />
          </div>
          <div className="col-md-9">
            <div className="card shadow">
              <div className="card-body p-4">
                {loader == true && <Loader />}

                {loader == false && orders.length == 0 && (
                  <Nostate title="Orders not found" />
                )}
                {loader == false && orders.length > 0 && (
                  <table className="table table-striped">
                    <thead>
                      <tr>
                        <th>ID</th>
                        <th>Customer</th>
                        <th>Email</th>
                        <th>Amount</th>
                        <th>Date</th>
                        <th>Payment</th>
                        <th>Status</th>
                      </tr>
                    </thead>
                    <tbody>
                      {orders.map((order) => (
                        <tr>
                          <td>
                            <Link to={`/order/details/${order.id}`}>
                              {order.id}
                            </Link>
                          </td>
                          <td>{order.name}</td>
                          <td>{order.email}</td>
                          <td>{order.grand_total}</td>
                          <td>{order.created_at}</td>
                          <td>
                            {order.payment_status == "paid" ? (
                              <span className="badge bg-success">Paid</span>
                            ) : (
                              <span className="badge bg-danger">Not Paid</span>
                            )}
                          </td>
                          <td>
                            {order.status == "pending" && (
                              <span className="badge bg-warning">
                                {" "}
                                Pending{" "}
                              </span>
                            )}
                            {order.status == "shipped" && (
                              <span className="badge bg-warning">
                                {" "}
                                Shipped{" "}
                              </span>
                            )}
                            {order.status == "delivered" && (
                              <span className="badge bg-success">
                                {" "}
                                Delivered{" "}
                              </span>
                            )}
                            {order.status == "cancelled" && (
                              <span className="badge bg-danger">
                                {" "}
                                Cancelled{" "}
                              </span>
                            )}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  )
}

export default MyOrders
