import React, { useState, useEffect } from 'react';
import axios from 'axios';

const SingleProduct = () => {
    const [product, setProduct] = useState(null);

    useEffect(() => {
        const fetchProduct = async () => {
            try {
                const res = await axios.post('http://127.0.0.1:5000/api/products');
                if (res.data.length > 0) {
                    setProduct(res.data[0]);
                    
                    // Trigger jQuery initializations after DOM updates
                    setTimeout(() => {
                        if (window.initContentWayPoint) window.initContentWayPoint();
                    }, 100);
                }
            } catch (err) {
                console.error("Error fetching product", err);
            }
        };
        fetchProduct();
    }, []);

    if (!product) return <div className="py-5 text-center">Loading...</div>;

    const productImage = product.image.startsWith('/') ? product.image : `/${product.image}`;

    return (
        <div>
            <div className="hero-wrap hero-bread" style={{ backgroundImage: "url('/images/bg_1.jpg')" }}>
                <div className="container">
                    <div className="row no-gutters slider-text align-items-center justify-content-center">
                        <div className="col-md-9 ftco-animate text-center">
                            <p className="breadcrumbs"><span className="mr-2"><a href="/">Home</a></span> <span className="mr-2"><a href="/shop">Products</a></span> <span>Product Single</span></p>
                            <h1 className="mb-0 bread">Product Single</h1>
                        </div>
                    </div>
                </div>
            </div>

            <section className="ftco-section">
                <div className="container">
                    <div className="row">
                        <div className="col-lg-6 mb-5 ftco-animate">
                            <a href={productImage} className="image-popup"><img src={productImage} className="img-fluid" alt={product.name} /></a>
                        </div>
                        <div className="col-lg-6 product-details pl-md-5 ftco-animate">
                            <h3>{product.name}</h3>
                            <div className="rating d-flex">
                                <p className="text-left mr-4">
                                    <a href="#" className="mr-2">5.0</a>
                                    <a href="#"><span className="ion-ios-star-outline"></span></a>
                                    <a href="#"><span className="ion-ios-star-outline"></span></a>
                                    <a href="#"><span className="ion-ios-star-outline"></span></a>
                                    <a href="#"><span className="ion-ios-star-outline"></span></a>
                                    <a href="#"><span className="ion-ios-star-outline"></span></a>
                                </p>
                                <p className="text-left mr-4">
                                    <a href="#" className="mr-2" style={{ color: '#000' }}>100 <span style={{ color: '#bbb' }}>Rating</span></a>
                                </p>
                                <p className="text-left">
                                    <a href="#" className="mr-2" style={{ color: '#000' }}>500 <span style={{ color: '#bbb' }}>Sold</span></a>
                                </p>
                            </div>
                            <p className="price"><span>${product.price ? product.price.toFixed(2) : '0.00'}</span></p>
                            <p>A small river named Duden flows by their place and supplies it with the necessary regelialia. It is a paradisematic country, in which roasted parts of sentences fly into your mouth.</p>
                            <div className="row mt-4">
                                <div className="col-md-6">
                                    <div className="form-group d-flex">
                                        <div className="select-wrap">
                                            <div className="icon"><span className="ion-ios-arrow-down"></span></div>
                                            <select name="" id="" className="form-control">
                                                <option value="">Small</option>
                                                <option value="">Medium</option>
                                                <option value="">Large</option>
                                                <option value="">Extra Large</option>
                                            </select>
                                        </div>
                                    </div>
                                </div>
                                <div className="w-100"></div>
                                <div className="input-group col-md-6 d-flex mb-3">
                                    <span className="input-group-btn mr-2">
                                        <button type="button" className="quantity-left-minus btn" data-type="minus" data-field="">
                                            <i className="ion-ios-remove"></i>
                                        </button>
                                    </span>
                                    <input type="text" id="quantity" name="quantity" className="form-control input-number" defaultValue="1" min="1" max="100" />
                                    <span className="input-group-btn ml-2">
                                        <button type="button" className="quantity-right-plus btn" data-type="plus" data-field="">
                                            <i className="ion-ios-add"></i>
                                        </button>
                                    </span>
                                </div>
                                <div className="w-100"></div>
                                <div className="col-md-12">
                                    <p style={{ color: '#000' }}>600 kg available</p>
                                </div>
                            </div>
                            <p><a href="/cart" className="btn btn-primary py-3 px-5">Add to Cart</a></p>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default SingleProduct;
