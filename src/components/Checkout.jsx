import { useState } from "react";
import { Layout } from "./common/Layout";
import { Link } from "react-router-dom";
import ProductImg from "../assets/images/Mens/six.jpg";

function Checkout() {
    const [paymentMethod, setPaymentMethod] = useState('cod')
    const handlePaymentMethod = (e) => 
    {
        setPaymentMethod(e.target.value)
    }
    return (
        <Layout>
            <div className="container">
                <div className="row">
                    <div className="col-md-12">
                        <nav aria-label="breadcrumb" className="py-4">
                            <ol className="breadcrumb">
                                <li className="breadcrumb-item">
                                    <Link to="/">Home</Link>
                                </li>
                                <li
                                    className="breadcrumb-item active"
                                    aria-current
                                >
                                    Checkout
                                </li>
                            </ol>
                        </nav>
                    </div>
                </div>
                <div className="row pb-5">
                    <div className="col-md-7">
                        <h3 className="border-bottom bp-3">
                            <strong>Billing Details</strong>
                        </h3>
                        <form action="">
                            <div className="row pt-3">
                                <div className="col-md-6">
                                    <div className="mb-3">
                                        <input
                                            type="text"
                                            className="form-control"
                                            placeholder="Name"
                                        />
                                    </div>
                                </div>
                                <div className="col-md-6">
                                    <div className="mb-3">
                                        <input
                                            type="text"
                                            className="form-control"
                                            placeholder="Email"
                                        />
                                    </div>
                                </div>
                                <div className="col-md-12">
                                    <div className="mb-3">
                                        <textarea
                                            name=""
                                            placeholder="Address"
                                            className="form-control"
                                            id=""
                                            rows={3}
                                        ></textarea>
                                    </div>
                                </div>
                                <div className="col-md-6">
                                    <div className="mb-3">
                                        <input
                                            type="text"
                                            className="form-control"
                                            placeholder="City"
                                        />
                                    </div>
                                </div>
                                <div className="col-md-6">
                                    <div className="mb-3">
                                        <input
                                            type="text"
                                            className="form-control"
                                            placeholder="State"
                                        />
                                    </div>
                                </div>
                                <div className="col-md-6">
                                    <div className="mb-3">
                                        <input
                                            type="text"
                                            className="form-control"
                                            placeholder="Zip"
                                        />
                                    </div>
                                </div>
                                <div className="col-md-6">
                                    <div className="mb-3">
                                        <input
                                            type="text"
                                            className="form-control"
                                            placeholder="Phone"
                                        />
                                    </div>
                                </div>
                            </div>
                        </form>
                    </div>
                    <div className="col-md-5">
                        <h3 className="border-bottom pb-3"></h3>
                        <table className="table">
                            <tbody>
                                <tr>
                                    <td width={100}>
                                        <img
                                            src={ProductImg}
                                            alt=""
                                            width={80}
                                        />
                                    </td>
                                    <td width={600}>
                                        <h4>Dummy Product Title</h4>
                                        <div className="d-flex align-items-center pt-3">
                                            <span>$10</span>
                                            <div className="ps-3">
                                                <button className="btn btn-size">
                                                    S
                                                </button>
                                            </div>
                                            <div className="ps-5">x1</div>
                                        </div>
                                    </td>
                                </tr>
                                <tr>
                                    <td width={100}>
                                        <img
                                            src={ProductImg}
                                            alt=""
                                            width={80}
                                        />
                                    </td>
                                    <td width={600}>
                                        <h4>Dummy Product Title</h4>
                                        <div className="d-flex align-items-center pt-3">
                                            <span>$10</span>
                                            <div className="ps-3">
                                                <button className="btn btn-size">
                                                    S
                                                </button>
                                            </div>
                                            <div className="ps-5">x1</div>
                                        </div>
                                    </td>
                                </tr>
                            </tbody>
                        </table>
                        <div className="row justify-content-end">
                            <div className="col-md-12">
                                <div className="d-flex justify-content-between border-bottom pb-2">
                                    <div>Subtotal</div>
                                    <div>$20</div>
                                </div>
                                <div className="d-flex justify-content-between border-bottom py-2">
                                    <div>Shipping</div>
                                    <div>$5</div>
                                </div>
                                <div className="d-flex justify-content-between border-bottom py-2">
                                    <div>Grand Total</div>
                                    <div>$25</div>
                                </div>
                                <div className="d-flex justify-content-end py-3">
                                    <button className="btn btn-primary">
                                        {" "}
                                        Proceed To Checkout
                                    </button>
                                </div>
                            </div>
                        </div>
                        <h3 className="border-bottom pb-3 pt-4">
                            <strong>Payment Method</strong>
                        </h3>

                        <div>
                            <input 
                            onClick={handlePaymentMethod}
                            type="radio" checked={paymentMethod == 'stripe'} value={'stripe'} name="stripe" id="" />
                            <label htmlFor="" className="form-label ps-2">Stripe</label>
                            <input  onClick={handlePaymentMethod} type="radio" checked={paymentMethod == 'cod'} value={'cod'} className="ms-3" name="stripe" id="" />
                            <label htmlFor="" className="form-label ps-2">COD</label>
                        </div>

                        <div className="d-flex justify-content-end py-3">
                            <button className="btn btn-primary">
                                Pay Now
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </Layout>
    );
}

export default Checkout;
