import React, { useState } from "react"
import { Layout } from "../../common/Layout"
import { Link } from "react-router-dom"
import Sidebar from "../../common/Sidebar"
import { useForm } from "react-hook-form"
import { adminToken, apiUrl } from "../../common/http"
import { toast } from "react-toastify"

function Shipping() {
  const [disabled, setDisable] = useState(false)
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({
    defaultValues: async () => {
      const res = await fetch(`${apiUrl}/shipping`, {
        method: "GET",
        headers: {
          "Content-type": "application/json",
          Accept: "application/json",
          Authorization: `Bearer ${adminToken()}`,
        },
      })
      const result = await res.json()

      if (res.status == 200) {
        reset({
          shipping_charge: result.data.shipping_charge,
        })
      } else {
        toast.error("Something went wrong.")
      }
    },
  })

  const saveShipping = async (data) => {
    setDisable(true)
    const res = await fetch(`${apiUrl}/save-shipping`, {
      method: "POST",
      headers: {
        "Content-type": "application/json",
        Accept: "application/json",
        Authorization: `Bearer ${adminToken()}`,
      },
      body: JSON.stringify(data),
    })
    const result = await res.json()
    if (res.status == 200) {
      toast.success(result.message)
    } else {
      toast.error("Something went wrong")
    }
    setDisable(false)
  }
  return (
    <Layout>
      <div className="container">
        <div className="row">
          <div className="d-flex justify-content-between mt-5 pb-3">
            <h4 className="h4 pb-0 mb-0">Shipping / Create</h4>
          </div>
          <div className="col-md-3">
            <Sidebar />
          </div>
          <div className="col-md-9">
            <form onSubmit={handleSubmit(saveShipping)} action="">
              <div className="card shadow">
                <div className="card-body p-4">
                  <div className="mb-3">
                    <label htmlFor="" className="form-label">
                      Shipping Charge
                    </label>
                    <input
                      {...register("shipping_charge", {
                        required: "The Shipping charge field is required",
                      })}
                      type="text"
                      className={`form-control ${
                        errors.shipping_charge && "is-invalid"
                      }`}
                      placeholder="Value"
                      name="shipping_charge"
                    />
                    {errors.shipping_charge && (
                      <p className="invalid-feedback">
                        {errors.shipping_charge.message}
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
                Update
              </button>
            </form>
          </div>
        </div>
      </div>
    </Layout>
  )
}

export default Shipping
