import { Layout } from "../../common/Layout"
import { Link, Outlet } from "react-router-dom"
import Sidebar from "../../common/Sidebar"
import { adminToken, apiUrl } from "../../common/http"
import { toast } from "react-toastify"
import Nostate from "../../common/Nostate"
import Loader from "../../common/Loader"
import { useEffect, useState } from "react"

function ShowOrders() {
  const [orders, setOrders] = useState([])
  const [loader, setLoader] = useState(false)
  const fetchOrders = async () => {
    setLoader(true)
    const res = await fetch(`${apiUrl}/orders`, {
      method: "GET",
      headers: {
        "Content-type": "application/json",
        Accept: "application/json",
        Authorization: `Bearer ${adminToken()}`,
      },
    })

    if (!res.ok) {
      throw new Error("Network response was not ok")
    }

    const result = await res.json()
    setLoader(false)
    setOrders(result.data)
  }

  useEffect(() => {
    fetchOrders()
  }, [])
  return (
    <Layout>
      <div className="container">
        <div className="row">
          <div className="d-flex justify-content-between mt-5 pb-3">
            <h4 className="h4 pb-0 mb-0">Orders</h4>
            <Link to="" className="btn btn-primary">
              Create
            </Link>
          </div>
          <div className="col-md-3">
            <Sidebar />
          </div>
          <div className="col-md-9">
            <div className="card shadow">
              <div className="card-body p-4">
                {loader == true && <Loader />}

                {loader == false && orders.length == 0 && (
                  <Nostate title="Orders not found" />
                )}

                {loader == false && orders && (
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
                            <Link to={`/admin/orders/${order.id}`}>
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

export default ShowOrders
