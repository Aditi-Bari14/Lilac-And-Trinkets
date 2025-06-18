import React from 'react';
import "./Aboutus.css";

const AboutUs = () => {
    return (
        <>
            <div className="center1">
                <div className="container2">
                    <div style={{ padding: '5vmax' }}>
                        <h1 style={{ marginLeft: '6.5vmax', fontWeight: '600', textDecoration: 'underline', fontSize: '50px', paddingBottom:'1.5vmax'}}>
                            About Us
                        </h1>
                        <p className='para'>
                            At Lilac&Trinkets, we believe in the power of small businesses and the creativity of home makers. Our
                            journey began with a simple idea – to create a platform that empowers individuals to showcase their
                            talents, share their crafts, and connect with a community that appreciates the unique and handmade.
                        </p>
                        <p className='para'>
                            Our Mission: Empowering Dreams, Celebrating Creativity
                        </p>
                        <p className='para'>
                            Our mission is to provide a space for small businesses and home makers to thrive. We understand the
                            passion and dedication that goes into every creation, and we are committed to offering a platform
                            that not only showcases your products but also tells the story behind each piece.
                        </p>
                    </div>
                    {/* <div>
                        <img
                            src="https://img.freepik.com/premium-photo/delicious-aesthetic-cupcake-abstract-seasonal-holiday-generative-ai_863013-1408.jpg"
                            alt=""
                            className="image1"
                        />
                    </div> */}
                </div>
            </div>
        </>
    );
};

export default AboutUs;
