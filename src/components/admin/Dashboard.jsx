import { Link } from "react-router-dom"
import { Layout } from "../common/Layout"
import Sidebar from "../common/Sidebar"
import { adminToken, apiUrl } from "../common/http"
import { useEffect, useState } from "react"
import { toast } from "react-toastify"
import Loader from "../common/Loader"
import { Spinner } from "react-bootstrap"

function Dashboard() {
  const [products, setProducts] = useState(0)
  const [orders, setOrders] = useState(0)
  const [users, setUsers] = useState(0)
  const fetchDashboard = async () => {
    const res = await fetch(`${apiUrl}/get-dashboard`, {
      method: "GET",
      headers: {
        "Content-type": "application/json",
        Accept: "application/json",
        Authorization: `Bearer ${adminToken()}`,
      },
    })
    const result = await res.json()

    if (res.ok) {
      setProducts(result.data.products)
      setOrders(result.data.orders)
      setUsers(result.data.users)
    } else {
      toast.error("Something went wrong.")
    }
  }

  useEffect(() => {
    fetchDashboard()
  }, [])
  return (
    <Layout>
      <div className="container">
        <div className="row">
          <div className="d-flex justify-content-between mt-5 pb-3">
            <h4 className="h4 pb-0 mb-0">Dashboard</h4>
          </div>
          <div className="col-md-3">
            <Sidebar />
          </div>
          <div className="col-md-9">
            <div className="row">
              <div className="col-md-4">
                <div className="card shadow">
                  <div className="card-body">
                    {users ? (
                      <h2>{users}</h2>
                    ) : (
                      <Spinner
                        animation="border"
                        role="status"
                        className="d-block"
                      >
                        <span className="visually-hidden">Loading...</span>
                      </Spinner>
                    )}
                    <span>Users</span>
                  </div>
                  <div className="card-footer">
                    <a href="">View Users</a>
                  </div>
                </div>
              </div>
              <div className="col-md-4">
                <div className="card shadow">
                  <div className="card-body">
                    {orders ? (
                      <h2>{orders}</h2>
                    ) : (
                      <Spinner
                        animation="border"
                        role="status"
                        className="d-block"
                      >
                        <span className="visually-hidden">Loading...</span>
                      </Spinner>
                    )}
                    <span>Orders</span>
                  </div>
                  <div className="card-footer">
                    <Link to="/admin/orders">View Orders</Link>
                  </div>
                </div>
              </div>
              <div className="col-md-4">
                <div className="card shadow">
                  <div className="card-body">
                   {products ? (
                      <h2>{products}</h2>
                    ) : (
                      <Spinner
                        animation="border"
                        role="status"
                        className="d-block"
                      >
                        <span className="visually-hidden">Loading...</span>
                      </Spinner>
                    )}
                    <span>Products</span>
                  </div>
                  <div className="card-footer">
                    <Link to="/admin/products">View Products</Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  )
}

export default Dashboard
