import React from 'react';
import { Link } from 'react-router-dom';

const ProductCard = ({ product }) => {
    return (
        <div className="col-md-6 col-lg-3 ftco-animate">
            <div className="product">
                <a href="#" className="img-prod"><img className="img-fluid" src={product.image.startsWith('/') ? product.image : `/${product.image}`} alt={product.name} />
                    {product.status && <span className="status">{product.status}</span>}
                    <div className="overlay"></div>
                </a>
                <div className="text py-3 pb-4 px-3 text-center">
                    <h3><a href="#">{product.name}</a></h3>
                    <div className="d-flex">
                        <div className="pricing">
                            <p className="price">
                                {product.discountPrice ? (
                                    <>
                                        <span className="mr-2 price-dc">${product.price.toFixed(2)}</span>
                                        <span className="price-sale">${product.discountPrice.toFixed(2)}</span>
                                    </>
                                ) : (
                                    <span>${product.price.toFixed(2)}</span>
                                )}
                            </p>
                        </div>
                    </div>
                    <div className="bottom-area d-flex px-3">
                        <div className="m-auto d-flex">
                            <a href="#" className="add-to-cart d-flex justify-content-center align-items-center text-center">
                                <span><i className="ion-ios-menu"></i></span>
                            </a>
                            <a href="#" className="buy-now d-flex justify-content-center align-items-center mx-1">
                                <span><i className="ion-ios-cart"></i></span>
                            </a>
                            <a href="#" className="heart d-flex justify-content-center align-items-center ">
                                <span><i className="ion-ios-heart"></i></span>
                            </a>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ProductCard;
