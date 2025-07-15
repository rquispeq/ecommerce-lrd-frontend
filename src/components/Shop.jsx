import React, { useEffect, useState } from "react"
import { Layout } from "./common/Layout"
import { Hero } from "./common/Hero"
import ProductImg from "../assets/images/eight.jpg"
import { Link, useSearchParams } from "react-router-dom"
import { apiUrl } from "./common/http"

export function Shop() {
  const [categories, setCategories] = useState([])
  const [brands, setBrands] = useState([])
  const [products, setProducts] = useState([])
  const [searchParams, setSearchParams] = useSearchParams()
  const [catChecked, setCatChecked] = useState(() => {
    const category = searchParams.get("category")
    return category ? category.split(",") : []
  })
  const [brandChecked, setBrandChecked] = useState(() => {
    const brand = searchParams.get("brand")
    return brand ? brand.split(",") : []
  })

  const fetchCategories = async () => {
    const response = await fetch(`${apiUrl}/get-categories`, {
      method: "GET",
      headers: {
        "Content-type": "application/json",
        Accept: "application/json",
      },
    })

    if (!response.ok) {
      throw new Error("Failed to fetch categories")
    }

    const data = await response.json()
    setCategories(data)
  }

  const fetchBrands = async () => {
    const response = await fetch(`${apiUrl}/get-brands`, {
      method: "GET",
      headers: {
        "Content-type": "application/json",
        Accept: "application/json",
      },
    })

    if (!response.ok) {
      throw new Error("Failed to fetch categories")
    }

    const data = await response.json()
    setBrands(data)
  }

  const fetchProducts = async () => {
    let search = []
    let params = ""
    if (catChecked.length > 0) {
      search.push(["category", catChecked])
    }

    if (brandChecked.length > 0) {
      search.push(["brand", brandChecked])
    }

    if (search.length > 0) {
      params = new URLSearchParams(search)
      setSearchParams(params)
    } else {
      setSearchParams({}) // Clear search params if no filters are applied
    }

    console.log(params)
    const response = await fetch(`${apiUrl}/get-products?${params}`, {
      method: "GET",
      headers: {
        "Content-type": "application/json",
        Accept: "application/json",
      },
    })

    if (!response.ok) {
      throw new Error("Failed to fetch categories")
    }

    const data = await response.json()
    setProducts(data)
  }

  const handleCategories = (e) => {
    const { checked, value } = e.target
    if (checked) {
      setCatChecked([...catChecked, value])
    } else {
      setCatChecked(catChecked.filter((id) => id !== value))
    }
  }

  const handleBrands = (e) => {
    const { checked, value } = e.target
    if (checked) {
      setBrandChecked([...brandChecked, value])
    } else {
      setBrandChecked(brandChecked.filter((id) => id !== value))
    }
  }

  useEffect(() => {
    console.log(catChecked)
    fetchCategories()
    fetchBrands()
    fetchProducts()
  }, [catChecked, brandChecked])

  console.log("valor inicial categorycheckd", catChecked)

  return (
    <Layout>
      <div className="container">
        <nav aria-label="breadcrumb" className="py-4">
          <ol className="breadcrumb">
            <li className="breadcrumb-item">
              <Link to="/">Home</Link>
            </li>
            <li className="breadcrumb-item active" aria-current>
              <Link to="/shop">Shop</Link>
            </li>
          </ol>
        </nav>
        <div className="row">
          <div className="col-md-3">
            <div className="card shadow border-0 mb-3">
              <div className="card-body p-4">
                <h3>Categories</h3>
                <ul>
                  {categories &&
                    categories.map((category) => (
                      <li className="mb-2" key={`category-${category.id}`}>
                        <input
                          defaultChecked={
                            searchParams.get("category")
                              ? searchParams
                                  .get("category")
                                  .includes(category.id)
                              : false
                          }
                          type="checkbox"
                          value={category.id}
                          onChange={handleCategories}
                          id={`category-${category.id}`}
                        />
                        <label
                          htmlFor={`category-${category.id}`}
                          className="ps-2"
                        >
                          {category.name}
                        </label>
                      </li>
                    ))}
                </ul>
              </div>
            </div>
            <div className="card shadow border-0 mb-3">
              <div className="card-body p-4">
                <h3>Brands</h3>
                <ul>
                  {brands &&
                    brands.map((brand) => (
                      <li className="mb-2" key={`brand-${brand.id}`}>
                        <input
                          checked={
                            searchParams.get("brand")
                              ? searchParams.get("brand").includes(brand.id)
                              : false
                          }
                          type="checkbox"
                          id={`brand-${brand.id}`}
                          value={brand.id}
                          onChange={handleBrands}
                        />
                        <label htmlFor={`brand-${brand.id}`} className="ps-2">
                          {brand.name}
                        </label>
                      </li>
                    ))}
                </ul>
              </div>
            </div>
          </div>
          <div className="col-md-9">
            <div className="row pb-5">
              {products &&
                products.map((product) => (
                  <div className="col-md-4 col-6" key={`product-${product.id}`}>
                    <div className="product card border-0">
                      <div className="card-img">
                        <img
                          src={product.image_url}
                          alt={product.title}
                          className="w-100"
                        />
                      </div>
                      <div className="card-body pt-3">
                        <Link to={`/product/${product.id}`}>
                          {product.title}
                        </Link>
                        <div className="price">
                          ${product.price}{" "}
                          {product.compare_price && (
                            <span className="text-decoration-line-through">
                              ${product.compare_price}
                            </span>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
            </div>
          </div>
        </div>
      </div>
    </Layout>
  )
}
