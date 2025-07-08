import React, { useState } from "react"
import { Layout } from "../../common/Layout"
import { Link, useNavigate } from "react-router-dom"
import Sidebar from "../../common/Sidebar"
import { useForm } from "react-hook-form"
import { adminToken, apiUrl } from "../../common/http"
import { toast } from "react-toastify"

function Create() {
  const [disabled, setDisable] = useState(false)
  const navigate = useNavigate()
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm()
  const saveBrand = async (data) => {
    setDisable(true)
    await fetch(`${apiUrl}/brands`, {
      method: "POST",
      headers: {
        "Content-type": "application/json",
        Accept: "application/json",
        Authorization: `Bearer ${adminToken()}`,
      },
      body: JSON.stringify(data),
    })
      .then((res) => res.json())
      .then((result) => {
        if (result.status == 201) {
          toast.success(result.message)

          navigate("/admin/brands")
        } else {
          toast.error(result.message)
        }
      })
      .catch(() => {
        setDisable(false)
      })
  }
  return (
    <Layout>
      <div className="container">
        <div className="row">
          <div className="d-flex justify-content-between mt-5 pb-3">
            <h4 className="h4 pb-0 mb-0">Brands / Create</h4>
            <Link to="/admin/brands" className="btn btn-primary">
              Back
            </Link>
          </div>
          <div className="col-md-3">
            <Sidebar />
          </div>
          <div className="col-md-9">
            <form onSubmit={handleSubmit(saveBrand)} action="">
              <div className="card shadow">
                <div className="card-body p-4">
                  <div className="mb-3">
                    <label htmlFor="" className="form-label">
                      Name
                    </label>
                    <input
                      {...register("name", {
                        required: "The name field is required",
                      })}
                      type="text"
                      className={`form-control ${errors.name && "is-invalid"}`}
                      placeholder="Name"
                      name="name"
                    />
                    {errors.name && (
                      <p className="invalid-feedback">{errors.name.message}</p>
                    )}
                  </div>
                  <div className="mb-3">
                    <label htmlFor="" className="form-label">
                      Status
                    </label>
                    <select
                      name="status"
                      {...register("status", {
                        required: "The status field is required",
                      })}
                      className={`form-control ${
                        errors.status && "is-invalid"
                      }`}
                    >
                      <option value="">Select a Status</option>
                      <option value="1">Active</option>
                      <option value="0">Block</option>
                    </select>
                    {errors.status && (
                      <p className="invalid-feedback">
                        {errors.status.message}
                      </p>
                    )}
                  </div>
                </div>
              </div>
              <button
                disabled={disabled}
                type="submit"
                className="btn btn-primary mt-3"
              >
                Create
              </button>
            </form>
          </div>
        </div>
      </div>
    </Layout>
  )
}

export default Create
