import React, { useState } from 'react';
import "./Addnewproduct.scss";
import { toast } from "react-toastify"
const Addnewproduct = ({ section }) => {
    const [input, setInput] = useState({
        product_name: "",
        price: "",
        size: "", // now a single string
        quantity: "",
        description: "",
        category: ""
    });

    const [productImage, setProductImage] = useState(null); // store file separately

    const handleInput = (e) => {
        const { name, value, type, files } = e.target;

        if (type === "file") {
            setProductImage(files[0]);
        } else {
            setInput(prev => ({
                ...prev,
                [name]: value
            }));
        }
    };

    const handleForm = async (e) => {
        e.preventDefault();

        const formData = new FormData();
        formData.append("product_img", productImage);
        formData.append("product_name", input.product_name);
        formData.append("price", input.price);
        formData.append("size", JSON.stringify(input.size));
        formData.append("quantity", input.quantity);
        formData.append("description", input.description);
        formData.append("category", input.category);

        try {
            const res = await fetch("http://localhost:5000/api/auth/add-product", {
                method: "POST",
                body: formData,
            });

            const result = await res.json();

            if (res.ok) {
                toast.success("Product added successfully!");
                setInput({
                    product_name: "",
                    price: "",
                    size: "", // now a single string
                    quantity: "",
                    description: "",
                    category: ""
                })
                setProductImage(null);

            } else {
                toast.error("Fill all fields ");

            }
        } catch (error) {
            console.error("Fetch error:", error);
            toast.error("Something went wrong!");
        }
    };

    return (
        <>
            {section === "addnewproduct" && (
                <div className="add-new-product-container">
                    <h1>Add New Product</h1>
                    <div className="form">
                        <form onSubmit={handleForm} encType="multipart/form-data">
                            <label htmlFor="file">Product Image</label>
                            <input type="file" className='file' name='product_img' onChange={handleInput} />

                            <input
                                type="text"
                                placeholder='Product Name *'
                                name='product_name'
                                value={input.product_name}
                                onChange={handleInput}
                            />

                            <input
                                type="number"
                                placeholder='Product Price *'
                                name='price'
                                value={input.price}
                                onChange={handleInput}
                            />

                            <textarea
                                name="description"
                                placeholder='Product Description'
                                value={input.description}
                                onChange={handleInput}
                            ></textarea>

                            <div className="sizes">
                                <span>Select Size</span>

                                <input type="radio" id="M" name="size" value="medium" checked={input.size === "medium"} onChange={handleInput} />
                                <label htmlFor="M">M</label>

                                <input type="radio" id="SM" name="size" value="small" checked={input.size === "small"} onChange={handleInput} />
                                <label htmlFor="SM">SM</label>

                                <input type="radio" id="L" name="size" value="large" checked={input.size === "large"} onChange={handleInput} />
                                <label htmlFor="L">L</label>
                            </div>


                            <label htmlFor="category">Select Category</label>
                            <select name="category" value={input.category} onChange={handleInput}>
                                <option value="">Select</option>
                                <option value="men">Men</option>
                                <option value="kids">Kids</option>
                                <option value="women">Women</option>
                            </select>

                            <label htmlFor="quantity">Total Quantity</label>
                            <input
                                type="number"
                                name='quantity'
                                value={input.quantity}
                                onChange={handleInput}
                            />

                            <button type='submit'>Add Product</button>
                        </form>
                    </div>
                </div>
            )}
        </>
    );
};

export default Addnewproduct;
