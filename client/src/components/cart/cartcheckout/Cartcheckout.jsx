import React from 'react'
import './cartcheckout.scss'
const Cartcheckout = () => {
    return (
        <>
            <div className="cart-checkout">
                <h1>cart totals</h1>
                <div className="items-fileds">
                    <p>subtotal</p>
                    <p>$ 34.00</p>
                </div>
                <div className="items-fileds">
                    <p>shipping charges</p>
                    <p>$ 10.00</p>
                </div>
                <div className="items-fileds">
                    <p className='total'>total</p>
                    <p className='total'>$ 44.00</p>
                </div>
                <button>proceed to checkout </button>
            </div>
        </>
    )
}

export default Cartcheckout