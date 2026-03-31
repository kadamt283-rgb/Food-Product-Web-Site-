import React, { useEffect } from 'react';

const Wishlist = () => {
    useEffect(() => {
        // Trigger jQuery initializations after DOM updates
        setTimeout(() => {
            if (window.initContentWayPoint) window.initContentWayPoint();
        }, 100);
    }, []);

    const wishlistItems = [
        { id: 1, name: "Bell Pepper", price: 4.90, image: "/images/product-1.jpg" },
        { id: 2, name: "Strawberry", price: 15.70, image: "/images/product-2.jpg" },
        { id: 3, name: "Green Beans", price: 15.70, image: "/images/product-3.jpg" },
        { id: 4, name: "Purple Cabbage", price: 15.70, image: "/images/product-4.jpg" },
        { id: 5, name: "Tomato", price: 15.70, image: "/images/product-5.jpg" },
        { id: 6, name: "Broccoli", price: 15.70, image: "/images/product-6.jpg" }
    ];

    return (
        <div>
            <div className="hero-wrap hero-bread" style={{ backgroundImage: "url('/images/bg_1.jpg')" }}>
                <div className="container">
                    <div className="row no-gutters slider-text align-items-center justify-content-center">
                        <div className="col-md-9 ftco-animate text-center">
                            <p className="breadcrumbs"><span className="mr-2"><a href="/">Home</a></span> <span>Wishlist</span></p>
                            <h1 className="mb-0 bread">My Wishlist</h1>
                        </div>
                    </div>
                </div>
            </div>

            <section className="ftco-section ftco-cart">
                <div className="container">
                    <div className="row">
                        <div className="col-md-12 ftco-animate">
                            <div className="cart-list">
                                <table className="table">
                                    <thead className="thead-primary">
                                        <tr className="text-center">
                                            <th>&nbsp;</th>
                                            <th>Product List</th>
                                            <th>&nbsp;</th>
                                            <th>Price</th>
                                            <th>Quantity</th>
                                            <th>Total</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {wishlistItems.map((item) => (
                                            <tr key={item.id} className="text-center">
                                                <td className="product-remove"><a href="#"><span className="ion-ios-close"></span></a></td>
                                                <td className="image-prod"><div className="img" style={{ backgroundImage: `url(${item.image})` }}></div></td>
                                                <td className="product-name">
                                                    <h3>{item.name}</h3>
                                                    <p>Far far away, behind the word mountains, far from the countries</p>
                                                </td>
                                                <td className="price">${item.price.toFixed(2)}</td>
                                                <td className="quantity">
                                                    <div className="input-group mb-3">
                                                        <input type="text" name="quantity" className="quantity form-control input-number" defaultValue="1" min="1" max="100" />
                                                    </div>
                                                </td>
                                                <td className="total">${item.price.toFixed(2)}</td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default Wishlist;
