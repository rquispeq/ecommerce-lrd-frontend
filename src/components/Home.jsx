import { Button } from "bootstrap";

import "swiper/css";
import { LatestProducts } from "./common/LatestProducts";
import { FeaturedProduct } from "./common/FeaturedProduct";
import { Hero } from "./common/Hero";
import { Layout } from "./common/Layout";

export function Home() {
    return (
        <>
            <Layout>
                <Hero />

                <LatestProducts />

                <FeaturedProduct />
            </Layout>
        </>
    );
}
