import React from 'react';
import { Link } from 'react-router-dom'; // Import Link from react-router-dom
import { useSelector } from 'react-redux';

const Header = () => {
    const { user, loading, isAuthenticated } = useSelector((state) => state.user);
    
    return (
        <>
            <div className="header1">
                <h1 className="character jumpanimation">Lilac&Trinkets</h1>
                <div>
                    <ul>
                        <li><Link to="/" className="notextdec">Home</Link></li> 
                        <li><Link to="/products" className="notextdec">Products</Link></li> 
                        <li><Link to="/aboutus" className="notextdec">About Us</Link></li> 
                        {!isAuthenticated && (
                            <li><Link to="/login" className="notextdec">Login</Link></li>
                        )}
                        {isAuthenticated && (
                            <li><Link to="/account" className="notextdec">{user.name}</Link></li> 
                        )}
                        <li><Link to="/search" className="notextdec"><i className="fa-solid fa-magnifying-glass black-text"></i></Link></li>
                        <li><Link to="/cart" className="notextdec"><i className="fa-solid fa-cart-shopping black-text"></i></Link></li>
                    </ul>
                </div>
            </div>
            <div style={{ backgroundColor: 'grey', height: '1px' }}></div>
        </>
    );
}

export default Header;