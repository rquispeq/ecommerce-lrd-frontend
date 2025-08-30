import {
  CheckoutProvider,
  PaymentElement,
  useCheckout,
} from "@stripe/react-stripe-js"
import React, { useContext, useEffect, useState } from "react"
import { apiUrl, userToken } from "./common/http"
import { toast } from "react-toastify"
import { CartContext } from "./context/Cart"
import { useNavigate } from "react-router-dom"
import { useForm } from "react-hook-form"
import { Alert } from "react-bootstrap"

function CheckoutForm({orderId}) {
  const checkout = useCheckout()
  const [paymentMethod, setPaymentMethod] = useState("cod")
  const [shippingCharge, setShippingCharge] = useState(0)
  const {cart, subtotal, getQty } = useContext(CartContext)
  const [loadingPay, setLoadingPay] = useState(false)
  const [errorStripeTransaction, setErrorStripeTransaction] = useState(false)
  const navigate = useNavigate()
  const handlePaymentMethod = (e) => {
    setPaymentMethod(e.target.value)
    setErrorStripeTransaction(false)
  }

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm()

  const submitPay = async (data,event) => {
    setLoadingPay(true)
    setErrorStripeTransaction(false)
    // We don't want to let default form submission happen here,
    // which would refresh the page.
    console.log('submitPay')
    if (paymentMethod == "cod") {
      await updateOrder(data, "not paid")
    } else {
      event.preventDefault()
      await updateOrder(data, "not paid")
      const result = await checkout.confirm({ email: "ronymquispe@gmail.com" })
      setLoadingPay(false)
      if (result.type === "error") {
        // Show error to your customer (for example, payment details incomplete)
        console.log("ERROR luego de submit", result.error.message)
        // toast.error("Ocurrió un problema.")
        setErrorStripeTransaction(true)
      } else {
        console.log("NO ERROR", result)
        // Your customer will be redirected to your `return_url`. For some payment
        // methods like iDEAL, your customer will be redirected to an intermediate
        // site first to authorize the payment, then redirected to the `return_url`.
      }
    }
  }

  const updateOrder = async (formData, paymentStatus) => {
    const newFormData = {
      ...formData,
      grand_total: subtotal() + shippingCharge,
      subtotal: subtotal(),
      shipping: shippingCharge,
      discount: 0,
      payment_status: paymentStatus,
      status: "pending",
      cart: cart,
      payment_method: paymentMethod
    }

    const res = await fetch(`${apiUrl}/order/${orderId}`, {
      method: "PUT",
      headers: {
        "Content-type": "application/json",
        Accept: "application/json",
        Authorization: `Bearer ${userToken()}`,
      },
      body: JSON.stringify(newFormData),
    })

    const result = await res.json()

    if (res.status != 200) {
      console.log("error al crear la order", result)
      toast.error(result.message)
    } else {
      // toast.success(result.message)
      if (paymentMethod == "cod"){
        navigate(`/order/confirmation/${result.id}`)
      }
    }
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

  useEffect(() => {
    fetchShippingCharge()
  }, [])

  return (
    <form onSubmit={handleSubmit(submitPay)}>
      <div className="row pb-5">
        <div className="col-md-7">
          <h3 className="border-bottom bp-3">
            <strong>Billing Details</strong>
          </h3>
          <div className="row pt-3">
            <div className="col-md-6">
              <div className="mb-3">
                <input
                  {...register("name", {
                    required: "The name field is required",
                  })}
                  type="text"
                  className={`form-control ${errors.name && "is-invalid"}`}
                  placeholder="Name"
                />
                {errors.name && (
                  <p className="invalid-feedback">{errors.name.message}</p>
                )}
              </div>
            </div>
            <div className="col-md-6">
              <div className="mb-3">
                <input
                  {...register("email", {
                    required: "The email field is required",
                    pattern: {
                      value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                      message: "Invalid email address",
                    },
                  })}
                  type="text"
                  className={`form-control ${errors.email && "is-invalid"}`}
                  placeholder="Email"
                />
                {errors.email && (
                  <p className="invalid-feedback">{errors.email.message}</p>
                )}
              </div>
            </div>
            <div className="col-md-12">
              <div className="mb-3">
                <textarea
                  {...register("address", {
                    required: "The address field is required",
                  })}
                  placeholder="Address"
                  className={`form-control ${errors.address && "is-invalid"}`}
                  id=""
                  rows={3}
                ></textarea>
                {errors.address && (
                  <p className="invalid-feedback">{errors.address.message}</p>
                )}
              </div>
            </div>
            <div className="col-md-6">
              <div className="mb-3">
                <input
                  {...register("city", {
                    required: "The city field is required",
                  })}
                  type="text"
                  className={`form-control ${errors.city && "is-invalid"}`}
                  placeholder="City"
                />
                {errors.city && (
                  <p className="invalid-feedback">{errors.city.message}</p>
                )}
              </div>
            </div>
            <div className="col-md-6">
              <div className="mb-3">
                <input
                  {...register("state", {
                    required: "The state field is required",
                  })}
                  type="text"
                  className={`form-control ${errors.state && "is-invalid"}`}
                  placeholder="State"
                />
                {errors.state && (
                  <p className="invalid-feedback">{errors.state.message}</p>
                )}
              </div>
            </div>
            <div className="col-md-6">
              <div className="mb-3">
                <input
                  {...register("zip", {
                    required: "The zip field is required",
                  })}
                  type="text"
                  className={`form-control ${errors.zip && "is-invalid"}`}
                  placeholder="Zip"
                />
                {errors.zip && (
                  <p className="invalid-feedback">{errors.zip.message}</p>
                )}
              </div>
            </div>
            <div className="col-md-6">
              <div className="mb-3">
                <input
                  {...register("mobile", {
                    required: "The mobile field is required",
                  })}
                  type="text"
                  className={`form-control ${errors.mobile && "is-invalid"}`}
                  placeholder="Phone"
                />
                {errors.mobile && (
                  <p className="invalid-feedback">{errors.mobile.message}</p>
                )}
              </div>
            </div>
          </div>
        </div>
        <div className="col-md-5">
          <h3 className="border-bottom pb-3"></h3>
          <table className="table">
            <tbody>
              {cart &&
                cart.map((item) => {
                  return (
                    <tr key={`cart-${item.id}`}>
                      <td width={100}>
                        <img src={item.image_url} alt="" width={80} />
                      </td>
                      <td width={600}>
                        <h4>{item.title}</h4>
                        <div className="d-flex align-items-center pt-3">
                          <span>${item.price}</span>
                          <div className="ps-3">
                            {item.size && (
                              <button className="btn btn-size">
                                {item.size}
                              </button>
                            )}
                          </div>
                          <div className="ps-5">x{item.quantity}</div>
                        </div>
                      </td>
                    </tr>
                  )
                })}
            </tbody>
          </table>
          <div className="row justify-content-end">
            <div className="col-md-12">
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
            </div>
          </div>
          <h3 className="border-bottom pb-3 pt-4">
            <strong>Payment Method</strong>
          </h3>
          <div>
            <input
              onClick={handlePaymentMethod}
              type="radio"
              defaultChecked={paymentMethod == "stripe"}
              value={"stripe"}
              name="payment_method"
              id="stripe"
            />
            <label htmlFor="stripe" className="form-label ps-2">
              Stripe
            </label>

            <input
              onClick={handlePaymentMethod}
              type="radio"
              defaultChecked={paymentMethod == "cod"}
              value={"cod"}
              className="ms-3"
              name="payment_method"
              id="cod"
            />
            <label htmlFor="cod" className="form-label ps-2">
              COD
            </label>
          </div>
          { errorStripeTransaction && <Alert variant="danger">Error with transaction.</Alert>}
          {paymentMethod == "stripe" && <PaymentElement />}

          <div className="d-flex justify-content-end py-3">
            <button type="submit" className={`btn btn-primary ${loadingPay && 'disabled'}`}>
              {loadingPay ? "Paying..." : "Pay Now"}
            </button>
          </div>
        </div>
      </div>
    </form>
  )
}

export default CheckoutForm
