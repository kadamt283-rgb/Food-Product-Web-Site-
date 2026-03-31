import React, { useState, useEffect } from 'react';
import axios from 'axios';
import ProductCard from '../components/ProductCard';

const Shop = () => {
    const [products, setProducts] = useState([]);
    const [filteredProducts, setFilteredProducts] = useState([]);
    const [categories, setCategories] = useState([]);
    const [activeCategory, setActiveCategory] = useState('All');

    useEffect(() => {
        const fetchData = async () => {
            try {
                const productRes = await axios.post('http://127.0.0.1:5000/api/products');
                setProducts(productRes.data);
                setFilteredProducts(productRes.data);

                const categoryRes = await axios.post('http://127.0.0.1:5000/api/categories');
                setCategories(categoryRes.data);

                // Trigger jQuery initializations after DOM updates
                setTimeout(() => {
                    if (window.initContentWayPoint) window.initContentWayPoint();
                }, 100);
            } catch (err) {
                console.error("Error fetching data", err);
            }
        };
        fetchData();
    }, []);

    const filterProducts = (category) => {
        setActiveCategory(category);
        if (category === 'All') {
            setFilteredProducts(products);
        } else {
            setFilteredProducts(products.filter(p => p.category === category));
        }
    };

    return (
        <div>
            <div className="hero-wrap hero-bread" style={{ backgroundImage: "url('/images/bg_1.jpg')" }}>
                <div className="container">
                    <div className="row no-gutters slider-text align-items-center justify-content-center">
                        <div className="col-md-9 ftco-animate text-center">
                            <p className="breadcrumbs"><span className="mr-2"><a href="/">Home</a></span> <span>Products</span></p>
                            <h1 className="mb-0 bread">Products</h1>
                        </div>
                    </div>
                </div>
            </div>

            <section className="ftco-section">
                <div className="container">
                    <div className="row justify-content-center">
                        <div className="col-md-10 mb-5 text-center">
                            <ul className="product-category">
                                <li><a onClick={() => filterProducts('All')} className={activeCategory === 'All' ? 'active' : ''} style={{ cursor: 'pointer' }}>All</a></li>
                                {categories.map((cat, idx) => (
                                    <li key={idx}><a onClick={() => filterProducts(cat.name)} className={activeCategory === cat.name ? 'active' : ''} style={{ cursor: 'pointer' }}>{cat.name}</a></li>
                                ))}
                            </ul>
                        </div>
                    </div>
                    <div className="row">
                        {filteredProducts.map((product) => (
                            <ProductCard key={product._id} product={product} />
                        ))}
                    </div>
                    <div className="row mt-5">
                        <div className="col text-center">
                            <div className="block-27">
                                <ul>
                                    <li><a href="#">&lt;</a></li>
                                    <li className="active"><span>1</span></li>
                                    <li><a href="#">2</a></li>
                                    <li><a href="#">3</a></li>
                                    <li><a href="#">4</a></li>
                                    <li><a href="#">5</a></li>
                                    <li><a href="#">&gt;</a></li>
                                </ul>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default Shop;
