import React, { useState, useEffect } from 'react';
import axios from 'axios';

const Blog = () => {
    const [blogs, setBlogs] = useState([]);

    useEffect(() => {
        const fetchBlogs = async () => {
            try {
                const res = await axios.post('http://127.0.0.1:5000/api/blogs');
                setBlogs(res.data);

                // Trigger jQuery initializations after DOM updates
                setTimeout(() => {
                    if (window.initContentWayPoint) window.initContentWayPoint();
                }, 100);
            } catch (err) {
                console.error("Error fetching blogs", err);
            }
        };
        fetchBlogs();
    }, []);

    return (
        <div>
            <div className="hero-wrap hero-bread" style={{ backgroundImage: "url('/images/bg_1.jpg')" }}>
                <div className="container">
                    <div className="row no-gutters slider-text align-items-center justify-content-center">
                        <div className="col-md-9 ftco-animate text-center">
                            <p className="breadcrumbs"><span className="mr-2"><a href="/">Home</a></span> <span>Blog</span></p>
                            <h1 className="mb-0 bread">Blog</h1>
                        </div>
                    </div>
                </div>
            </div>

            <section className="ftco-section ftco-degree-bg">
                <div className="container">
                    <div className="row">
                        <div className="col-lg-8 ftco-animate">
                            <div className="row">
                                {blogs.length > 0 ? blogs.map((blog, idx) => (
                                    <div key={idx} className="col-md-12 d-flex ftco-animate">
                                        <div className="blog-entry align-self-stretch d-md-flex">
                                            <a href="#" className="block-20" style={{ backgroundImage: `url(/${blog.image.startsWith('/') ? blog.image.substring(1) : blog.image})` }}>
                                            </a>
                                            <div className="text d-block pl-md-4">
                                                <div className="meta mb-3">
                                                    <div><a href="#">{new Date(blog.date).toDateString()}</a></div>
                                                    <div><a href="#">{blog.author}</a></div>
                                                    <div><a href="#" className="meta-chat"><span className="icon-chat"></span> 3</a></div>
                                                </div>
                                                <h3 className="heading"><a href="#">{blog.title}</a></h3>
                                                <p>{blog.content.substring(0, 150)}...</p>
                                                <p><a href="#" className="btn btn-primary py-2 px-3">Read more</a></p>
                                            </div>
                                        </div>
                                    </div>
                                )) : (
                                    <div className="col-md-12 text-center">
                                        <p>No blog posts found. Seed the database!</p>
                                    </div>
                                )}
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default Blog;
