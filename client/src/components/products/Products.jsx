import React from 'react'
import "./Products.scss";
import { SlLike, SlDislike, SlBriefcase, SlHeart } from "react-icons/sl";
const Products = React.memo(({ name, price, image }) => {
    return (
        <>
            <div className="product-container">
                <div className="product-image">

                    <img src={image} loading='lazy' alt={name} />
                </div>
                <p className='name'>{name}</p>
                <div className="container-icons">
                    <p className='price'>$ {price}</p>
                    <div className="icons-feedback">
                        <span><SlLike /></span>
                        <span><SlDislike /></span>
                        <span><SlBriefcase /></span>
                        <span><SlHeart /></span>
                    </div>
                </div>

            </div>
        </>
    )
});

export default Products