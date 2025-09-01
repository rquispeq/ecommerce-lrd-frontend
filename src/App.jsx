// import { useEffect, useState } from 'react'
import { BrowserRouter, Route, Routes } from "react-router-dom"
import { Home } from "./components/Home"
import { Shop } from "./components/Shop"
import Product from "./components/Product"
import Cart from "./components/Cart"
import Checkout from "./components/Checkout"
import Login from "./components/admin/Login"
import { ToastContainer } from "react-toastify"
import Dashboard from "./components/admin/Dashboard"
import { AdminRequireAuth } from "./components/admin/AdminRequireAuth"
import { default as ShowCategory } from "./components/admin/category/Show"
import { default as CreateCategory } from "./components/admin/category/Create"
import { default as EditCategory } from "./components/admin/category/Edit"

import { default as ShowBrand } from "./components/admin/brand/Show"
import { default as CreateBrand } from "./components/admin/brand/Create"
import { default as EditBrand } from "./components/admin/brand/Edit"

import { default as ShowProduct } from "./components/admin/product/Show"
import { default as CreateProduct } from "./components/admin/product/Create"
import { default as EditProduct } from "./components/admin/product/Edit"
import Register from "./components/Register"
import { default as LoginCustomer } from "./components/Login"
import Profile from "./components/Profile"
import RequireAuth from "./components/RequireAuth"
import Confirmation from "./components/Confirmation"
import ShowOrders from "./components/admin/order/ShowOrders"
import { default as ShowOrder } from "./components/admin/order/Show"
import MyOrders from "./components/front/MyOrders"
import OrderDetail from "./components/front/OrderDetail"
import Shipping from "./components/admin/shipping/Shipping"
import { default as ShowUser } from "./components/admin/users/Show"
import ChangePassword from "./components/ChangePassword"

function App() {
  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/shop" element={<Shop />} />
          <Route path="/product/:id" element={<Product />} />
          <Route path="/cart" element={<Cart />} />
          {/* User */}
          <Route
            path="/checkout"
            element={
              <RequireAuth>
                <Checkout />
              </RequireAuth>
            }
          />
          <Route
            path="/order/confirmation/:id"
            element={
              <RequireAuth>
                <Confirmation />
              </RequireAuth>
            }
          />
          <Route
            path="/order/details/:id"
            element={
              <RequireAuth>
                <OrderDetail />
              </RequireAuth>
            }
          />
          <Route path="/account/register" element={<Register />} />
          <Route path="/account/login" element={<LoginCustomer />} />
          <Route
            path="/account"
            element={
              <RequireAuth>
                <Profile />
              </RequireAuth>
            }
          />
          <Route
            path="/account/orders"
            element={
              <RequireAuth>
                <MyOrders />
              </RequireAuth>
            }
          />
          <Route
            path="/account/change_password"
            element={
              <RequireAuth>
                <ChangePassword/>
              </RequireAuth>
            }
          />
          {/* End User */}

          {/* Admin */}
          <Route path="/admin/login" element={<Login />} />
          <Route
            path="/admin/dashboard"
            element={
              <AdminRequireAuth>
                <Dashboard />
              </AdminRequireAuth>
            }
          />

          <Route
            path="/admin/change_password"
            element={
              <AdminRequireAuth>
                <ChangePassword/>
              </AdminRequireAuth>
            }
          />

          {/* Category Routes */}
          <Route
            path="/admin/categories"
            element={
              <AdminRequireAuth>
                <ShowCategory />
              </AdminRequireAuth>
            }
          />
          <Route
            path="/admin/categories/create"
            element={
              <AdminRequireAuth>
                <CreateCategory />
              </AdminRequireAuth>
            }
          />
          <Route
            path="/admin/categories/edit/:id"
            element={
              <AdminRequireAuth>
                <EditCategory />
              </AdminRequireAuth>
            }
          />

          {/* Brand Routes */}
          <Route
            path="/admin/brands"
            element={
              <AdminRequireAuth>
                <ShowBrand />
              </AdminRequireAuth>
            }
          />
          <Route
            path="/admin/brands/create"
            element={
              <AdminRequireAuth>
                <CreateBrand />
              </AdminRequireAuth>
            }
          />
          <Route
            path="/admin/brands/edit/:id"
            element={
              <AdminRequireAuth>
                <EditBrand />
              </AdminRequireAuth>
            }
          />

          {/* Product Routes */}
          <Route
            path="/admin/products"
            element={
              <AdminRequireAuth>
                <ShowProduct />
              </AdminRequireAuth>
            }
          />
          <Route
            path="/admin/products/create"
            element={
              <AdminRequireAuth>
                <CreateProduct />
              </AdminRequireAuth>
            }
          />
          <Route
            path="/admin/products/edit/:id"
            element={
              <AdminRequireAuth>
                <EditProduct />
              </AdminRequireAuth>
            }
          />
          {/* End Product Routes */}

          {/* Orders Routes */}
          <Route
            path="/admin/orders"
            element={
              <AdminRequireAuth>
                <ShowOrders />
              </AdminRequireAuth>
            }
          />
          <Route
            path="/admin/orders/:id"
            element={
              <AdminRequireAuth>
                <ShowOrder />
              </AdminRequireAuth>
            }
          />

          <Route
            path="/admin/shipping"
            element={
              <AdminRequireAuth>
                <Shipping />
              </AdminRequireAuth>
            }
          />
          {/* End Orders Routes */}

          {/* Users Routes */}
          <Route
            path="/admin/users"
            element={
              <AdminRequireAuth>
                <ShowUser />
              </AdminRequireAuth>
            }
          />
          {/* End Users Routes */}

          {/* End Admins */}
        </Routes>
      </BrowserRouter>
      <ToastContainer />
    </>
  )
}

export default App
