import React, { useState } from 'react'
import "./productDetails.scss"
import { products } from "../../assets/frontend_assets/assets.js";
import Products from '../products/Products.jsx';
import men from "../../assets/frontend_assets/p_img2.png"
import { Helmet } from 'react-helmet';
const ProductDetails = () => {
    const [selectedCategory, setSelectedCategory] = useState("Men");
    return (
        <>
            <Helmet>
                <title>product details with customer reviews</title>
            </Helmet>
            <div className="product-details-container">
                <div className="left-product-image">
                    <img src={men} alt="" />
                </div>
                <div className="right-product-details">
                    <h3>product name in details</h3>
                    <p className='stars'>⭐⭐⭐⭐⭐ (122)</p>
                    <h2>$ 100</h2>
                    <p className='short-desc'>A lightweight, usually knitted, pullover shirt, close-fitting and with a round neckline and
                        short sleeves, worn as an undershirt or outer garment.</p>
                    <span>select size</span>
                    <div className="size-buttons">

                        <button>S</button>
                        <button>M</button>
                        <button>L</button>
                        <button>XL</button>
                        <button>XXL</button>
                    </div>
                    <button className='add-to-cart'>add to cart</button>

                    <p className='terms'>terms and condition : <br /> 100% Original product.

                        Cash on delivery is available on this product.

                        Easy return and exchange policy within 7 days.</p>

                </div>
            </div>
            <div className="descriptions">
                <span>description</span>
                <p>An e-commerce website is an online platform that facilitates the buying and selling of products or services over the internet. It serves as a virtual marketplace where businesses and individuals can showcase their products, interact with customers, and conduct transactions without the need for a physical presence. E-commerce websites have gained immense popularity due to their convenience, accessibility, and the global reach they offer.

                    E-commerce websites typically display products or services along with detailed descriptions, images, prices, and any available variations (e.g., sizes, colors). Each product
                    usually has its own dedicated page with relevant information.</p>
            </div>

            <h1>Related product</h1>
            <div className="related-products men-products">
                {products.filter((item) => item.category === selectedCategory)
                    .slice(1, 6)
                    .map((item, key) => (
                        <div className="items">
                            <Products key={key} name={item.name} price={item.price} image={item.image} />
                        </div>
                    ))
                }
            </div>
        </>
    )
}

export default ProductDetails