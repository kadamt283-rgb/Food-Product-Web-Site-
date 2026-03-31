import React, { useState, useEffect } from 'react';
import axios from 'axios';
import ProductCard from '../components/ProductCard';

const Home = () => {
    const [products, setProducts] = useState([]);
    const [categories, setCategories] = useState([]);

    useEffect(() => {
        const fetchData = async () => {
            try {
                const productRes = await axios.post('http://127.0.0.1:5000/api/products');
                setProducts(productRes.data.slice(0, 8)); 
                const categoryRes = await axios.post('http://127.0.0.1:5000/api/categories');
                setCategories(categoryRes.data);

                setTimeout(() => {
                    if (window.initCarousel) window.initCarousel();
                    if (window.initContentWayPoint) window.initContentWayPoint();
                }, 100);
            } catch (err) {
                console.error("Error fetching data", err);
            }
        };
        fetchData();
    }, []);

    return (
        <div>
            <section id="home-section" className="hero">
                <div className="home-slider owl-carousel">
                    <div className="slider-item" style={{ backgroundImage: 'url(/images/bg_1.jpg)' }}>
                        <div className="overlay"></div>
                        <div className="container">
                            <div className="row slider-text justify-content-center align-items-center" data-scrollax-parent="true">
                                <div className="col-md-12 ftco-animate text-center">
                                    <h1 className="mb-2">We serve Fresh Vegestables &amp; Fruits</h1>
                                    <h2 className="subheading mb-4">We deliver organic vegetables &amp; fruits</h2>
                                    <p><a href="#" className="btn btn-primary">View Details</a></p>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="slider-item" style={{ backgroundImage: 'url(/images/bg_2.jpg)' }}>
                        <div className="overlay"></div>
                        <div className="container">
                            <div className="row slider-text justify-content-center align-items-center" data-scrollax-parent="true">
                                <div className="col-sm-12 ftco-animate text-center">
                                    <h1 className="mb-2">100% Fresh &amp; Organic Foods</h1>
                                    <h2 className="subheading mb-4">We deliver organic vegetables &amp; fruits</h2>
                                    <p><a href="#" className="btn btn-primary">View Details</a></p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            <section className="ftco-section">
                <div className="container">
                    <div className="row no-gutters ftco-services">
                        <div className="col-md-3 text-center d-flex align-self-stretch ftco-animate">
                            <div className="media block-6 services mb-md-0 mb-4">
                                <div className="icon bg-color-1 active d-flex justify-content-center align-items-center mb-2">
                                    <span className="flaticon-shipped"></span>
                                </div>
                                <div className="media-body">
                                    <h3 className="heading">Free Shipping</h3>
                                    <span>On order over $100</span>
                                </div>
                            </div>
                        </div>
                        <div className="col-md-3 text-center d-flex align-self-stretch ftco-animate">
                            <div className="media block-6 services mb-md-0 mb-4">
                                <div className="icon bg-color-2 d-flex justify-content-center align-items-center mb-2">
                                    <span className="flaticon-diet"></span>
                                </div>
                                <div className="media-body">
                                    <h3 className="heading">Always Fresh</h3>
                                    <span>Product well package</span>
                                </div>
                            </div>
                        </div>
                        <div className="col-md-3 text-center d-flex align-self-stretch ftco-animate">
                            <div className="media block-6 services mb-md-0 mb-4">
                                <div className="icon bg-color-3 d-flex justify-content-center align-items-center mb-2">
                                    <span className="flaticon-award"></span>
                                </div>
                                <div className="media-body">
                                    <h3 className="heading">Superior Quality</h3>
                                    <span>Quality Products</span>
                                </div>
                            </div>
                        </div>
                        <div className="col-md-3 text-center d-flex align-self-stretch ftco-animate">
                            <div className="media block-6 services mb-md-0 mb-4">
                                <div className="icon bg-color-4 d-flex justify-content-center align-items-center mb-2">
                                    <span className="flaticon-customer-service"></span>
                                </div>
                                <div className="media-body">
                                    <h3 className="heading">Support</h3>
                                    <span>24/7 Support</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            <section className="ftco-section ftco-category ftco-no-pt">
                <div className="container">
                    <div className="row">  
                        <div className="col-md-8">
                            <div className="row">
                                <div className="col-md-6 order-md-last align-items-stretch d-flex">
                                    <div className="category-wrap-2 ftco-animate img align-self-stretch d-flex" style={{ backgroundImage: 'url(/images/category.jpg)' }}>
                                        <div className="text text-center">
                                            <h2>Vegetables</h2>
                                            <p>Protect the health of every home</p>
                                            <p><a href="#" className="btn btn-primary">Shop now</a></p>
                                        </div>
                                    </div>
                                </div>
                                <div className="col-md-6">
                                    {categories.slice(0, 2).map((cat, idx) => (
                                        <div key={idx} className="category-wrap ftco-animate img mb-4 d-flex align-items-end" style={{ backgroundImage: `url(/${cat.image})` }}>
                                            <div className="text px-3 py-1">
                                                <h2 className="mb-0"><a href="#">{cat.name}</a></h2>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>

                        <div className="col-md-4">
                            {categories.slice(2, 4).map((cat, idx) => (
                                <div key={idx} className="category-wrap ftco-animate img mb-4 d-flex align-items-end" style={{ backgroundImage: `url(/${cat.image})` }}>
                                    <div className="text px-3 py-1">
                                        <h2 className="mb-0"><a href="#">{cat.name}</a></h2>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </section>

            <section className="ftco-section">
                <div className="container">
                    <div className="row justify-content-center mb-3 pb-3">
                        <div className="col-md-12 heading-section text-center ftco-animate">
                            <span className="subheading">Featured Products</span>
                            <h2 className="mb-4">Our Products</h2>
                            <p>Far far away, behind the word mountains, far from the countries Vokalia and Consonantia</p>
                        </div>
                    </div>
                </div>
                <div className="container">
                    <div className="row">
                        {products.map((product) => (
                            <ProductCard key={product._id} product={product} />
                        ))}
                    </div>
                </div>
            </section>

            <section className="ftco-section img" style={{ backgroundImage: 'url(/images/bg_3.jpg)' }}>
                <div className="container">
                    <div className="row justify-content-end">
                        <div className="col-md-6 heading-section ftco-animate deal-of-the-day ftco-animate">
                            <span className="subheading">Best Price For You</span>
                            <h2 className="mb-4">Deal of the day</h2>
                            <p>Far far away, behind the word mountains, far from the countries Vokalia and Consonantia</p>
                            <h3><a href="#">Spinach</a></h3>
                            <span className="price">$10 <a href="#">now $5 only</a></span>
                            <div id="timer" className="d-flex mt-5">
                                <div className="time" id="days"></div>
                                <div className="time pl-3" id="hours"></div>
                                <div className="time pl-3" id="minutes"></div>
                                <div className="time pl-3" id="seconds"></div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default Home;
