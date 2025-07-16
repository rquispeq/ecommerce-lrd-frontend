import { Layout } from "./common/Layout";
import { Link, useParams } from "react-router-dom";
import { Swiper, SwiperSlide } from "swiper/react";
import { Thumbs, FreeMode, Navigation } from "swiper/modules";
import "swiper/css";
import "swiper/css/free-mode";
import "swiper/css/navigation";
import "swiper/css/thumbs";

import ProductImgOne from "../assets/images/Mens/five.jpg";
import ProductImgTwo from "../assets/images/Mens/six.jpg";
import ProductImgThree from "../assets/images/Mens/seven.jpg";
import { useEffect, useState } from "react";
import { Rating } from "react-simple-star-rating";
import Tab from "react-bootstrap/Tab";
import Tabs from "react-bootstrap/Tabs";
import { apiUrl } from "./common/http";

function Product() {
    const [thumbsSwiper, setThumbsSwiper] = useState(null);
    const [rating, ] = useState(4.5);
    const [product, setProduct] = useState([])
    const params = useParams()

    const fetchProduct = async () => {
      const res =  await fetch(`${apiUrl}/get-product/${params.id}`);
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.message || "Failed to fetch product");
      }
      setProduct(data);
    }

    useEffect(() => {
      fetchProduct()
    }, [])

    return (
        <Layout>
            <div className="container product-detail">
                <div className="row">
                    <div className="col-md-12">
                        <nav aria-label="breadcrumb" className="py-4">
                            <ol className="breadcrumb">
                                <li className="breadcrumb-item">
                                    <Link to="/">Home</Link>
                                </li>
                                <li className="breadcrumb-item">
                                    <Link to="/shop">Shop</Link>
                                </li>
                                <li
                                    className="breadcrumb-item active"
                                    aria-current
                                >
                                    {product.title}
                                </li>
                            </ol>
                        </nav>
                    </div>
                </div>
                <div className="row mb-5">
                    <div className="col-md-5">
                        <div className="row">
                            <div className="col-2">
                                <Swiper
                                    style={{
                                        "--swiper-navigation-color": "#000",
                                        "--swiper-pagination-color": "#000",
                                    }}
                                    onSwiper={setThumbsSwiper}
                                    // loop={true}
                                    direction={`vertical`}
                                    spaceBetween={10}
                                    slidesPerView={6}
                                    freeMode={true}
                                    watchSlidesProgress={true}
                                    modules={[FreeMode, Navigation, Thumbs]}
                                    className="mySwiper mt-2"
                                >
                                  {
                                    product.product_images && product.product_images.map((image, index) => (
                                      <SwiperSlide key={index}>
                                        <div className="content">
                                          <img
                                            src={image.image_url}
                                            height={100}
                                            className="w-100"
                                          />
                                        </div>
                                      </SwiperSlide>
                                    ))
                                  }
                                </Swiper>
                            </div>
                            <div className="col-10">
                                <Swiper
                                    style={{
                                        "--swiper-navigation-color": "#000",
                                        "--swiper-pagination-color": "#000",
                                    }}
                                    // loop={true}
                                    spaceBetween={0}
                                    navigation={true}
                                    thumbs={
                                        thumbsSwiper
                                            ? { swiper: thumbsSwiper }
                                            : undefined
                                    }
                                    modules={[FreeMode, Navigation, Thumbs]}
                                    className="mySwiper2"
                                >
                                  {
                                    product.product_images && product.product_images.map((image, index) => (
                                      <SwiperSlide key={index}>
                                        <div className="content">
                                          <img
                                            src={image.image_url}
                                            className="w-100"
                                          />
                                        </div>
                                      </SwiperSlide>
                                    ))
                                  }
                                </Swiper>
                            </div>
                        </div>
                    </div>
                    <div className="col-md-7">
                        <h2>{product.title}</h2>
                        <div className="d-flex">
                            <Rating size={20} readonly initialValue={rating} />
                            <span className="pt-1 ps-2">10 reviews</span>
                        </div>
                        <div className="price h3 py-3">
                            ${product.price}{" "}
                            {product.compare_price && <span className="text-decoration-line-through">
                                ${product.compare_price}
                            </span>}
                        </div>

                        <div>
                            {product.short_description ? (
                                <p>{product.short_description}</p>
                            ) : (
                                <p>No description available</p>
                            )}
                        </div>
                        <div className="pt-3">
                            <strong>Select Size</strong>
                            <div className="sizes pt-2">
                              {product.product_sizes && product.product_sizes.map((product_size, index) => (
                                <button
                                    key={index}
                                    className="btn btn-size me-2"
                                >
                                    {product_size.size.name}
                                </button>
                              ))}
                            </div>
                        </div>

                        <div className="add-to-cart mt-4">
                            <button className="btn btn-primary t ext-uppercase">
                                Add to cart
                            </button>
                        </div>
                        <hr />

                        <div>
                            <strong>SKU: </strong>
                            {product.sku ? product.sku : "N/A"}
                        </div>
                    </div>
                </div>

                <div className="row pb-5">
                    <div className="col-md-12">
                        <Tabs
                            defaultActiveKey="description"
                            id="uncontrolled-tab-example"
                            className="mb-3"
                        >
                            <Tab eventKey="description" title="Description">
                                <div dangerouslySetInnerHTML={{ __html: product.description ? product.description : "No description available" }}></div>
                            </Tab>
                            <Tab eventKey="review" title="Reviews (10)">
                                Reviews Area
                            </Tab>
                            
                        </Tabs>
                    </div>
                </div>
            </div>
        </Layout>
    );
}

export default Product;
