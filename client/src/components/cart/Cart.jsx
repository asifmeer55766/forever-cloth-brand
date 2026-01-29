import React from 'react'

import { CiSquareMinus, CiTrash, CiSquarePlus } from "react-icons/ci";
import './cart.scss'
import products from "../../assets/frontend_assets/p_img3.png"
import Cartcheckout from './cartcheckout/Cartcheckout';
import { Helmet } from 'react-helmet';
const Cart = () => {
  return (
    <>
      <Helmet>
        <title>your cart</title>
      </Helmet>
      <h1>your cart</h1>
      <div className="cart-container">
        <div className="items-container">
          <img src={products} alt="" />
          <p className='p1'>dolor sit amet consectetur adipisicing elit.</p>
          <p className='p2'>$50</p>
          <p className='p3'>M</p>
          <div className="inc-dec">
            <span><CiSquarePlus /></span>
            <span>10</span>
            <span><CiSquareMinus /></span>
          </div>
          <span className='trash'><CiTrash /></span>
        </div>
      </div>
      <div className="cart-checkout-container">

        <Cartcheckout />
      </div>
    </>
  )
}

export default Cart