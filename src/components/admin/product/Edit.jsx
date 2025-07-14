import React, { useEffect, useMemo, useRef, useState } from "react"
import { Layout } from "../../common/Layout"
import { Link, useNavigate, useParams } from "react-router-dom"
import Sidebar from "../../common/Sidebar"
import { useForm } from "react-hook-form"
import { adminToken, apiUrl } from "../../common/http"
import { toast } from "react-toastify"
import JoditEditor from "jodit-react"

function Edit({ placeholder }) {
  const [disabled, setDisable] = useState(false)
  const [categories, setCategories] = useState([])
  const [brands, setBrands] = useState([])
  const [sizes, setSizes] = useState([])
  const [productSizes, setProductSizes] = useState([])
  const [galleryObj, setGalleryObj] = useState([])
  const navigate = useNavigate()
  const params = useParams()

  const editor = useRef(null)
  const [content, setContent] = useState("")

  const config = useMemo(
    () => ({
      readonly: false, // all options from https://xdsoft.net/jodit/docs/,
      placeholder: placeholder || "Start typings...",
    }),
    [placeholder]
  )

  const {
    register,
    handleSubmit,
    reset,
    setError,
    formState: { errors },
  } = useForm({
    defaultValues: async () => {
      const res = await fetch(`${apiUrl}/products/${params.id}`, {
        method: "GET",
        headers: {
          "Content-type": "application/json",
          Accept: "application/json",
          Authorization: `Bearer ${adminToken()}`,
        },
      })
      const result = await res.json()
      if (res.ok) {
        setGalleryObj(result.data.product_images)
        setProductSizes(result.product_sizes)
        reset({
          title: result.data.title,
          category: result.data.category_id,
          brand: result.data.brand_id,
          short_description: result.data.short_description,
          description: result.data.description,
          price: result.data.price,
          compare_price: result.data.compare_price,
          sku: result.data.sku,
          barcode: result.data.barcode,
          qty: result.data.qty,
          status: result.data.status,
          is_featured: result.data.is_featured,
        })
      } else {
        console.log("Something went wrong")
        toast.error(result.message)
      }
    },
  })

  const updateProduct = async (data) => {
    setDisable(true)

    const formData = { ...data, description: content }
    try {
      const res = await fetch(`${apiUrl}/products/${params.id}`, {
        method: "PUT",
        headers: {
          "Content-type": "application/json",
          Accept: "application/json",
          Authorization: `Bearer ${adminToken()}`,
        },
        body: JSON.stringify(formData),
      })
      const result = await res.json()
      if (!res.ok) {
        // Muestra el mensaje del backend por consola
        console.error(result)
        const formErrors = result.errors
        Object.keys(formErrors).forEach((field) => {
          setError(field, { message: formErrors[field][0] })
        })
        throw new Error(result.message || "Error al crear el producto")
      }
      navigate("/admin/products")
      toast.success(result.message)
    } finally {
      setDisable(false)
    }
  }

  const fetchCategories = async () => {
    await fetch(`${apiUrl}/categories`, {
      method: "GET",
      headers: {
        "Content-type": "application/json",
        Accept: "application/json",
        Authorization: `Bearer ${adminToken()}`,
      },
    })
      .then((res) => res.json())
      .then((result) => {
        setCategories(result.data)
      })
  }

  const fetchBrands = async () => {
    await fetch(`${apiUrl}/brands`, {
      method: "GET",
      headers: {
        "Content-type": "application/json",
        Accept: "application/json",
        Authorization: `Bearer ${adminToken()}`,
      },
    })
      .then((res) => res.json())
      .then((result) => {
        setBrands(result.data)
      })
  }

  const fetchSizes = async () => {
    const res = await fetch(`${apiUrl}/sizes`, {
      method: "GET",
      headers: {
        "Content-type": "application/json",
        Accept: "application/json",
        Authorization: `Bearer ${adminToken()}`,
      },
    })
    const result = await res.json()

    if (res.ok) {
      setSizes(result.data)
    } else {
      toast.error(result.message || "Something went wrong")
    }
  }

  const handleFile = async (e) => {
    const formData = new FormData()
    const file = e.target.files[0]
    formData.append("image", file)
    formData.append("product_id", params.id)
    setDisable(true)

    const res = await fetch(`${apiUrl}/save-product-image`, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${adminToken()}`,
      },
      body: formData,
    })

    const result = await res.json()

    if (res.ok) {
      setGalleryObj([...galleryObj, result.data])
    } else {
      toast.error(result.errors.image[0] || "Something went wrong")
    }

    e.target.value = ""
    setDisable(false)
  }

  const handleDeleteImage = async (imageId) => {
    if (!confirm("Are you sure you want to delete this image?")) {
      return
    }

    const res = await fetch(`${apiUrl}/delete-product-image/${imageId}`, {
      method: "DELETE",
      headers: {
        "Content-type": "application/json",
        Accept: "application/json",
        Authorization: `Bearer ${adminToken()}`,
      },
    })
    const result = await res.json()

    if (res.ok) {
      const newGallery = galleryObj.filter(
        (imageData) => imageData.id != imageId
      )
      setGalleryObj(newGallery)
      toast.success(result.message)
    } else {
      toast.error(result.message || "Something went wrong")
    }
  }

  const changeImage = async (image_name) => {
    const res = await fetch(
      `${apiUrl}/change-product-default-image?product_id=${params.id}&image=${image_name}`,
      {
        method: "GET",
        headers: {
          "Content-type": "application/json",
          Accept: "application/json",
          Authorization: `Bearer ${adminToken()}`,
        },
      }
    )
    const result = await res.json()

    if (res.ok) {
      toast.success(result.message)
    } else {
      toast.error(result.message || "Something went wrong")
    }
  }

  useEffect(() => {
    fetchSizes()
    fetchCategories()
    fetchBrands()
  }, [])

  return (
    <Layout>
      <div className="container">
        <div className="row">
          <div className="d-flex justify-content-between mt-5 pb-3">
            <h4 className="h4 pb-0 mb-0">Products / Edit</h4>
            <Link to="/admin/products" className="btn btn-primary">
              Back
            </Link>
          </div>
          <div className="col-md-3">
            <Sidebar />
          </div>
          <div className="col-md-9">
            <form onSubmit={handleSubmit(updateProduct)} action="">
              <div className="card shadow">
                <div className="card-body p-4">
                  <div className="mb-3">
                    <label htmlFor="" className="form-label">
                      Title
                    </label>
                    <input
                      {...register("title", {
                        required: "The title field is required",
                      })}
                      type="text"
                      className={`form-control ${errors.title && "is-invalid"}`}
                      placeholder="Title"
                      name="title"
                    />
                    {errors.title && (
                      <p className="invalid-feedback">{errors.title.message}</p>
                    )}
                  </div>
                  <div className="row">
                    <div className="col-md-6">
                      <div className="mb-3">
                        <label htmlFor="" className="form-label">
                          Category
                        </label>
                        <select
                          {...register("category", {
                            required: "The category field is required",
                          })}
                          name="category"
                          id=""
                          className={`form-control ${
                            errors.category && "is-invalid"
                          }`}
                        >
                          <option value="">Select a Category</option>
                          {categories &&
                            categories.map((category) => {
                              return (
                                <option
                                  key={`category-${category.id}`}
                                  value={category.id}
                                >
                                  {category.name}
                                </option>
                              )
                            })}
                        </select>
                        {errors.category && (
                          <p className="invalid-feedback">
                            {errors.category.message}
                          </p>
                        )}
                      </div>
                    </div>
                    <div className="col-md-6">
                      <div className="mb-3">
                        <label htmlFor="" className="form-label">
                          Brand
                        </label>
                        <select
                          {...register("brand")}
                          name="brand"
                          id=""
                          className={`form-control ${
                            errors.brand && "is-invalid"
                          }`}
                        >
                          <option value="">Select a Brand</option>
                          {brands &&
                            brands.map((brand) => {
                              return (
                                <option
                                  key={`brand-${brand.id}`}
                                  value={brand.id}
                                >
                                  {brand.name}
                                </option>
                              )
                            })}
                        </select>
                        {errors.brand && (
                          <p className="invalid-feedback">
                            {errors.brand.message}
                          </p>
                        )}
                      </div>
                    </div>
                  </div>

                  <div className="mb-3">
                    <label htmlFor="" className="form-label">
                      Short description
                    </label>
                    <textarea
                      {...register("short_description")}
                      name="short_description"
                      id="short_description"
                      placeholder="Short description"
                      className={`form-control ${
                        errors.short_description && "is-invalid"
                      }`}
                      rows={3}
                    ></textarea>
                    {errors.short_description && (
                      <p className="invalid-feedback">
                        {errors.short_description.message}
                      </p>
                    )}
                  </div>

                  <div className="mb-3">
                    <label htmlFor="" className="form-label">
                      Description
                    </label>
                    <JoditEditor
                      ref={editor}
                      value={content}
                      config={config}
                      tabIndex={1}
                      onBlur={(newContent) => setContent(newContent)}
                    />
                  </div>

                  <h3 className="py-3 border-bottom mb-3">Pricing</h3>
                  <div className="row">
                    <div className="col-md-6">
                      <div className="mb-3">
                        <label htmlFor="" className="form-label">
                          Price
                        </label>
                        <input
                          {...register("price", {
                            required: "The price field is required",
                          })}
                          type="text"
                          name="price"
                          id="price"
                          placeholder="Price"
                          className={`form-control ${
                            errors.price && "is-invalid"
                          }`}
                        />
                        {errors.price && (
                          <p className="invalid-feedback">
                            {errors.price.message}
                          </p>
                        )}
                      </div>
                    </div>
                    <div className="col-md-6">
                      <div className="mb-3">
                        <label htmlFor="" className="form-label">
                          Discounted Price
                        </label>
                        <input
                          {...register("compare_price")}
                          type="text"
                          className="form-control"
                          id="discounted_price"
                          placeholder="Discounted Price"
                        />
                      </div>
                    </div>
                  </div>

                  <h3 className="py-3 border-bottom mb-3">Inventory</h3>
                  <div className="row">
                    <div className="col-md-6">
                      <div className="mb-3">
                        <label htmlFor="" className="form-label">
                          SKU
                        </label>
                        <input
                          {...register("sku", {
                            required: "The sku field is required",
                          })}
                          type="text"
                          name="sku"
                          id="sku"
                          placeholder="SKU"
                          className={`form-control ${
                            errors.sku && "is-invalid"
                          }`}
                        />
                        {errors.sku && (
                          <p className="invalid-feedback">
                            {errors.sku.message}
                          </p>
                        )}
                      </div>
                    </div>
                    <div className="col-md-6">
                      <div className="mb-3">
                        <label htmlFor="" className="form-label">
                          BarCode
                        </label>
                        <input
                          {...register("barcode")}
                          type="text"
                          className="form-control"
                          id="barcode"
                          placeholder="BarCode"
                        />
                      </div>
                    </div>
                  </div>

                  <div className="row">
                    <div className="col-md-6">
                      <div className="mb-3">
                        <label htmlFor="" className="form-label">
                          Qty
                        </label>
                        <input
                          {...register("qty")}
                          type="text"
                          id="qty"
                          placeholder="Qty"
                          className="form-control"
                        />
                      </div>
                    </div>
                    <div className="col-md-6">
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

                  <div className="mb-3">
                    <label htmlFor="" className="form-label">
                      Featured
                    </label>
                    <select
                      {...register("is_featured", {
                        required: "The featured field is required",
                      })}
                      name="is_featured"
                      id=""
                      className={`form-control ${
                        errors.is_featured && "is-invalid"
                      }`}
                    >
                      <option value="">Select Featured</option>
                      <option value="yes">Yes</option>
                      <option value="no">No</option>
                    </select>
                    {errors.is_featured && (
                      <p className="invalid-feedback">
                        {errors.is_featured.message}
                      </p>
                    )}
                  </div>
                  <h3 className="py-3 border-bottom mb">Sizes</h3>
                  <div className="mb-3">
                    {sizes &&
                      sizes.map((size) => (
                        <div
                          className="form-check-inline ps-2"
                          key={`size-${size.id}`}
                        >
                          <input
                            {...register("sizes")}
                            className="form-check-input"
                            type="checkbox"
                            id={`size-${size.id}`}
                            value={size.id}
                            checked={productSizes.includes(size.id)}
                            onChange={(e) => {
                              if (e.target.checked) {
                                setProductSizes([...productSizes, size.id])
                              } else {
                                setProductSizes(
                                  productSizes.filter((id) => id !== size.id)
                                )
                              }
                            }}
                          />
                          <label
                            htmlFor={`size-${size.id}`}
                            className="form-check-label ps-2"
                          >
                            {size.name}
                          </label>
                        </div>
                      ))}
                  </div>

                  <h3 className="py-3 border-bottom mb-3">Gallery</h3>
                  <div className="mb-3">
                    <label htmlFor="" className="form-label">
                      Image
                    </label>
                    <input
                      onChange={handleFile}
                      type="file"
                      name="image"
                      id="image"
                      className="form-control"
                    />
                  </div>
                  <div className="mb-3">
                    <div className="row">
                      {galleryObj &&
                        galleryObj.map((imageData, index) => {
                          return (
                            <div className="col-md-3" key={`image-${index}`}>
                              <div className="card shadow">
                                <img
                                  src={imageData.image_url}
                                  alt=""
                                  className="w-100"
                                />
                              </div>
                              <button
                                type="button"
                                className="btn btn-danger mt-3 w-100"
                                onClick={() => handleDeleteImage(imageData.id)}
                              >
                                Delete
                              </button>
                              <button
                                type="button"
                                className="btn btn-secondary mt-3 w-100"
                                onClick={() => changeImage(imageData.name)}
                              >
                                Set as default
                              </button>
                            </div>
                          )
                        })}
                    </div>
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

export default Edit
