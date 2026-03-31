import React, { useState, useEffect } from 'react';

const Cart = () => {
    const [cartItems, setCartItems] = useState([
        { id: 1, name: "Bell Pepper", price: 80, quantity: 1, image: "/images/product-1.jpg" },
        { id: 2, name: "Strawberry", price: 120, quantity: 2, image: "/images/product-2.jpg" }
    ]);

    useEffect(() => {
        // Trigger jQuery initializations after DOM updates
        setTimeout(() => {
            if (window.initContentWayPoint) window.initContentWayPoint();
        }, 100);
    }, []);

    const total = cartItems.reduce((acc, item) => acc + item.price * item.quantity, 0);

    return (
        <div>
            <div className="hero-wrap hero-bread" style={{ backgroundImage: "url('/images/bg_1.jpg')" }}>
                <div className="container">
                    <div className="row no-gutters slider-text align-items-center justify-content-center">
                        <div className="col-md-9 ftco-animate text-center">
                            <p className="breadcrumbs"><span className="mr-2"><a href="/">Home</a></span> <span>Cart</span></p>
                            <h1 className="mb-0 bread">My Cart</h1>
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
                                            <th>&nbsp;</th>
                                            <th>Product name</th>
                                            <th>Price</th>
                                            <th>Quantity</th>
                                            <th>Total</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {cartItems.map((item) => (
                                            <tr key={item.id} className="text-center">
                                                <td className="product-remove"><a href="#"><span className="ion-ios-close"></span></a></td>
                                                <td className="image-prod"><div className="img" style={{ backgroundImage: `url(${item.image.startsWith('/') ? item.image : `/${item.image}`})` }}></div></td>
                                                <td className="product-name">
                                                    <h3>{item.name}</h3>
                                                    <p>Far far away, behind the word mountains, far from the countries</p>
                                                </td>
                                                <td className="price">${item.price.toFixed(2)}</td>
                                                <td className="quantity">
                                                    <div className="input-group mb-3">
                                                        <input type="text" name="quantity" className="quantity form-control input-number" defaultValue={item.quantity} min="1" max="100" />
                                                    </div>
                                                </td>
                                                <td className="total">${(item.price * item.quantity).toFixed(2)}</td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        </div>
                    </div>
                    <div className="row justify-content-end">
                        <div className="col-lg-4 mt-5 cart-wrap ftco-animate">
                            <div className="cart-total mb-3">
                                <h3>Cart Totals</h3>
                                <p className="d-flex">
                                    <span>Subtotal</span>
                                    <span>${total.toFixed(2)}</span>
                                </p>
                                <p className="d-flex">
                                    <span>Delivery</span>
                                    <span>$0.00</span>
                                </p>
                                <p className="d-flex">
                                    <span>Discount</span>
                                    <span>$3.00</span>
                                </p>
                                <hr />
                                <p className="d-flex total-price">
                                    <span>Total</span>
                                    <span>${(total - 3).toFixed(2)}</span>
                                </p>
                            </div>
                            <p><a href="/checkout" className="btn btn-primary py-3 px-4">Proceed to Checkout</a></p>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default Cart;
