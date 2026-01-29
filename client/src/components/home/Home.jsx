import React, { useState } from 'react'
import "./home.scss"
import SimpleSlider from '../slider/SimpleSlider'
import exchange from "../../assets/frontend_assets/exchange_icon.png"
import support from "../../assets/frontend_assets/support_img.png"
import quality from "../../assets/frontend_assets/quality_icon.png"
import Products from '../products/Products'
import { products } from "../../assets/frontend_assets/assets.js";
import { Helmet } from 'react-helmet'
const Home = () => {

    const [selectedCategory, setSelectedCategory] = useState("Men");
    const [selectedCategoryWomen, setSelectedCategoryWomen] = useState("Women");
    return (
        <>
            <Helmet>
                <title>Forever Ecommerce store</title>
            </Helmet>
            <div className="main">
                <SimpleSlider />
            </div>





            <div className="title-des">

                <h1>latest mens collections</h1>
                <p>Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the.</p>
            </div>
            <section className='men-products'>
                {products.filter((item) => item.category === selectedCategory)
                    .slice(1, 11)
                    .map((item, key) => (
                        <div className="items">
                            <Products key={key} name={item.name} price={item.price} image={item.image} />
                        </div>
                    ))
                }

            </section>




            <div className="title-des">

                <h1>latest womens collections</h1>
                <p>Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the.</p>
            </div>
            <section className='men-products'>
                {products.filter((item) => item.category === selectedCategoryWomen)
                    .slice(1, 6)
                    .map((item, key) => (
                        <div className="items">
                            <Products key={key} name={item.name} price={item.price} image={item.image} />
                        </div>
                    ))
                }

            </section>



            <section className="company-offers">
                <div className="boxes">
                    <img src={exchange} alt="" />
                    <h4>Easy Exchange Policy</h4>
                    <p>We offer hassle free exchange policy</p>
                </div>
                <div className="boxes">
                    <img src={support} alt="" />
                    <h4>7 Days Return Policy</h4>
                    <p>We provide 7 days free return policy</p>
                </div>
                <div className="boxes">
                    <img src={quality} alt="" />
                    <h4>Best customer support</h4>
                    <p>we provide 24/7 customer support</p>
                </div>
            </section>




        </>
    )
}

export default Home