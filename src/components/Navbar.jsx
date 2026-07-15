import React from 'react'
import './Navbar.css'
const Navbar = () => {
  return (
    <div>
        <div id="container">
            <div id="navbar">
                <div id="logo"><b>clear<span>wave</span></b></div>
                <div id="menublock">
                    <a href="" id="app">App</a>
                    <a href="" id="feature">Features</a>
                    <a href="" id="pricing">Pricing</a>
                    <a href="" id="reviews">Reviews</a>
                    <a href="">FAQ</a>
                </div>
                <div id="signin">
                    <a href="">Sign In</a>
                    <button id="sft">Start a Free Trial</button>
                </div>

            </div>
        </div>
            
    </div>
    )
}


export default Navbar