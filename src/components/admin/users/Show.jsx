import React, { useEffect, useState } from "react"
import { Layout } from "../../common/Layout"
import { Link, Outlet } from "react-router-dom"
import Sidebar from "../../common/Sidebar"
import { adminToken, apiUrl } from "../../common/http"
import Nostate from "../../common/Nostate"
import Loader from "../../common/Loader"

function Show() {
  const [users, setUsers] = useState([])
  const [loader, setLoader] = useState(false)
  const fetchUsers = async () => {
    setLoader(true)
    const res = await fetch(`${apiUrl}/users`, {
      method: "GET",
      headers: {
        "Content-type": "application/json",
        Accept: "application/json",
        Authorization: `Bearer ${adminToken()}`,
      },
    })

    const result = await res.json()

    if (res.status == 200) {
      setLoader(false)
      setUsers(result.data)
    } else {
      console.log("Something went wrong")
    }
    setLoader(false)
  }

  useEffect(() => {
    fetchUsers()
  }, [])

  return (
    <Layout>
      <div className="container">
        <div className="row">
          <div className="d-flex justify-content-between mt-5 pb-3">
            <h4 className="h4 pb-0 mb-0">Users </h4>
          </div>
          <div className="col-md-3">
            <Sidebar />
          </div>
          <div className="col-md-9">
            <div className="card shadow">
              <div className="card-body p-4">
                {loader == true && <Loader />}

                {loader == false && users.length == 0 && (
                  <Nostate title="Users not found" />
                )}
                {users.length > 0 && (
                  <table className="table table-hover">
                    <thead>
                      <tr>
                        <th>ID</th>
                        <th>Name</th>
                        <th>Email</th>
                        <th>Registered</th>
                      </tr>
                    </thead>
                    <tbody>
                      {users.map((user) => (
                        <tr>
                          <td>{user.id}</td>
                          <td>{user.name}</td>
                          <td>{user.email}</td>
                          <td>{user.created_at}</td>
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

export default Show
