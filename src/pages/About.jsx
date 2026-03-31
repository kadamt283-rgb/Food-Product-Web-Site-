import React, { useEffect } from 'react';

const About = () => {
    useEffect(() => {
        // Trigger jQuery initializations after DOM updates
        setTimeout(() => {
            if (window.initContentWayPoint) window.initContentWayPoint();
        }, 100);
    }, []);

    return (
        <div>
            <div className="hero-wrap hero-bread" style={{ backgroundImage: "url('/images/bg_1.jpg')" }}>
                <div className="container">
                    <div className="row no-gutters slider-text align-items-center justify-content-center">
                        <div className="col-md-9 ftco-animate text-center">
                            <p className="breadcrumbs"><span className="mr-2"><a href="/">Home</a></span> <span>About us</span></p>
                            <h1 className="mb-0 bread">About us</h1>
                        </div>
                    </div>
                </div>
            </div>

            <section className="ftco-section ftco-no-pb ftco-no-pt bg-light">
                <div className="container">
                    <div className="row">
                        <div className="col-md-5 p-md-5 img img-2 d-flex justify-content-center align-items-center" style={{ backgroundImage: "url(/images/about.jpg)" }}>
                            <a href="https://vimeo.com/45830194" className="icon popup-vimeo d-flex justify-content-center align-items-center">
                                <span className="icon-play"></span>
                            </a>
                        </div>
                        <div className="col-md-7 py-5 wrap-about pb-md-5 ftco-animate">
                            <div className="heading-section-bold mb-4 mt-md-5">
                                <div className="ml-md-0">
                                    <h2 className="mb-4">Welcome to Vegefoods an eCommerce website</h2>
                                </div>
                            </div>
                            <div className="pb-md-5">
                                <p>Far far away, behind the word mountains, far from the countries Vokalia and Consonantia, there live the blind texts. Separated they live in Bookmarksgrove right at the coast of the Semantics, a large language ocean.</p>
                                <p>But nothing the copy said could convince her and so it didn't take long before she decided to leave it (the copy) for a goodly separate land.</p>
                                <p><a href="#" className="btn btn-primary">Shop now</a></p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            <section className="ftco-section testimony-section">
                <div className="container">
                    <div className="row justify-content-center mb-5 pb-3">
                        <div className="col-md-7 heading-section ftco-animate text-center">
                            <span className="subheading">Testimony</span>
                            <h2 className="mb-4">Our satisfied customer says</h2>
                            <p>Far far away, behind the word mountains, far from the countries Vokalia and Consonantia, there live the blind texts. Separated they live in</p>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default About;
