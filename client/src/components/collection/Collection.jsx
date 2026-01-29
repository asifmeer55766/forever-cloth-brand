import React, { useState, useEffect, useMemo } from 'react';
import './Collection.scss';
import Products from '../products/Products';
import { products as allProducts } from '../../assets/frontend_assets/assets';
import Loader from '../Loader/Loader';
import { Helmet } from 'react-helmet';

const Collection = () => {
    const [selectedCategory, setSelectedCategory] = useState('');
    const [subCategory, setSubCategory] = useState('');
    const [products, setProducts] = useState([]);
    const [isFiltering, setIsFiltering] = useState(false);

    // ✅ Fetch all products once when component mounts
    useEffect(() => {
        setProducts(allProducts);
    }, []);

    // ✅ Filter only when category/subCategory changes
    const filteredProducts = useMemo(() => {
        if (!selectedCategory && !subCategory) {
            return products;
        }

        setIsFiltering(true);

        const filtered = products.filter((item) => {
            const categoryMatch = selectedCategory ? item.category === selectedCategory : true;
            const subCategoryMatch = subCategory ? item.subCategory === subCategory : true;
            return categoryMatch && subCategoryMatch;
        });

        // Simulate short delay for filtering if needed
        setTimeout(() => setIsFiltering(false), 150);
        return filtered;
    }, [selectedCategory, subCategory, products]);

    return (
        <>
            <Helmet>
                <title>buy your trustable products </title>
            </Helmet>
            <div className="collection-container">
                <div className="left-filters">
                    <h3>Filters</h3>
                    <div className="filter-categories filters">
                        <h4>Categories</h4>
                        {['Men', 'Women', 'Kids'].map((cat) => (
                            <div key={cat}>
                                <input
                                    type="radio"
                                    name="item"
                                    id={cat}
                                    value={cat}
                                    onChange={(e) => setSelectedCategory(e.target.value)}
                                />
                                <label htmlFor={cat}>{cat}</label>
                            </div>
                        ))}
                    </div>
                    <div className="filter-type filters">
                        <h4>Type</h4>
                        {['Topwear', 'Bottomwear', 'Winterwear'].map((type) => (
                            <div key={type}>
                                <input
                                    type="radio"
                                    name="sub"
                                    id={type}
                                    value={type}
                                    onChange={(e) => setSubCategory(e.target.value)}
                                />
                                <label htmlFor={type}>{type}</label>
                            </div>
                        ))}
                    </div>
                </div>

                <div className="right-products">
                    <div className="title">
                        <h3>All Collections</h3>
                    </div>

                    <section className="men-products">
                        {isFiltering ? (
                            <Loader />
                        ) : (
                            filteredProducts.map((item, key) => (
                                <div className="items" key={key}>
                                    <Products name={item.name} price={item.price} image={item.image} />
                                </div>
                            ))
                        )}
                    </section>
                </div>
            </div>
        </>
    );
};

export default Collection;
