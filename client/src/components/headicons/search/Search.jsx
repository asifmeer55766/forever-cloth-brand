import React, { useState } from 'react'
import "./search.scss"
import { Link } from 'react-router-dom';
import { SlMagnifier } from "react-icons/sl";
const Search = () => {
    const [searchmod, setSearchMod] = useState(false);
    const toggleserach = () => {
        setSearchMod(!searchmod);
    }
    return (
        <>
            <span onClick={toggleserach}> <SlMagnifier /></span>
            {
                searchmod ? (
                    <div className="search-container">
                        <input type="search" name="" id="" placeholder='Search products here...' />
                        <span><SlMagnifier /></span>
                    </div>) :
                    ""


            }
        </>
    )
}

export default Search