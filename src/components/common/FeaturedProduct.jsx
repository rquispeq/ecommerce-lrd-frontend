import { useEffect, useState } from "react"
import ProductImg from "../../assets/images/eleven.jpg"
import { apiUrl } from "./http"
import { Link } from "react-router-dom"
export function FeaturedProduct() {
  const [products, setProducts] = useState([])

  const featuredProducts = async () => {
    const res = await fetch(`${apiUrl}/featured-products`, {
      method: "GET",
      headers: {
        "Content-type": "application/json",
        Accept: "application/json",
      },
    })

    const result = await res.json()
    if (res.status === 200) {
      setProducts(result)
    } else {
      console.error("Failed to fetch latest products")
    }
  }

  useEffect(() => {
    featuredProducts()
  }, [])
  return (
    <section className="section-2 py-5">
      <div className="container">
        <h2>Featured Products</h2>
        <div className="row mt-4">
          {products &&
            products.map((product) => (
              <div className="col-md-3 col-6" key={product.id}>
                <div className="product card border-0">
                  <div className="card-img">
                    <Link to={`/product/${product.id}`}>
                      <img src={product.image_url} alt="" className="w-100" />
                    </Link>
                  </div>
                  <div className="card-body pt-3">
                    <Link to={`/product/${product.id}`}>{product.title}</Link>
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
    </section>
  )
}
