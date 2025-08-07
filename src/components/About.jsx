
import React, { useEffect , useState} from 'react';
import { FaSearch, FaShoppingBag } from 'react-icons/fa';
import '../assets/style/style.css';
import icon from '../assets/images/logo.png';
import heroimage from '../assets/images/a1.avif';
import { FaBookOpen, FaShippingFast, FaGift, FaUsers } from 'react-icons/fa';

import { Link } from 'react-router-dom';
import AOS from 'aos';
import 'aos/dist/aos.css';

function About() {
  useEffect(() => {
    AOS.init({
      duration: 1000, // animation duration
      once: true,     // animation only once
    });
  }, []);
  return (
      <>
        {/* Navbar */}
        <nav className="navbar navbar-expand-lg px-3" style={{ backgroundColor: 'gold' }}data-aos="flip-right">
          <div className="container-fluid">
            <Link className="navbar-brand text-white" to="/">BOOK HUB</Link>
            <Link to="/">
                                    <img src={icon} alt="bdrop" className='img-fluid' loading='eager' style={{width:'50px',height:'50px', borderRadius:'10px'}}/>
                                    </Link>
            <button className="navbar-toggler bg-white" type="button" data-bs-toggle="collapse" data-bs-target="#mainNavbar">
              <span className="navbar-toggler-icon"></span>
            </button>
  
            <div className="collapse navbar-collapse justify-content-end" id="mainNavbar">
              <ul className="navbar-nav">
                <li className="nav-item mx-2"><Link to="/" className="nav-link text-white">HOME</Link></li>
                <li className="nav-item mx-2"><Link to="/pro" className="nav-link text-white">STORE</Link></li>
                <li className="nav-item mx-2"><Link to="/gift" className="nav-link text-white">GIFT CARD</Link></li>
                 <li className="nav-item mx-2"><Link to="/about" className="nav-link text-white">ABOUT US</Link></li>
                <li className="nav-item mx-2"><Link to="/contact" className="nav-link text-white">FIND A STORE</Link></li>
                <li className="nav-item mx-2"><Link to="/track" className="nav-link text-white">TRACK AN ORDER</Link></li>
                <li className="nav-item mx-2"><Link to="/sign" className="nav-link text-white">REGISTER / LOGIN</Link></li>
  
              </ul>
               <div className="d-flex gap-3 align-items-center justify-content-center">
          <FaSearch style={{ cursor: 'pointer' }} />
          <FaShoppingBag style={{ cursor: 'pointer' }} />
        </div>
            </div>
           
          </div>
           
      </nav>
   <div className="container-fluid
      position-relative text-white text-center mt-5
      " style={{ backgroundImage: `url(${heroimage})`, backgroundSize: 'cover', backgroundPosition: 'center', height: '90vh' }}data-aos="flip-right">
        <div className="position-absolute top-0 start-0 w-100 h-100" style={{ backgroundColor: 'rgba(0,0,0,0.5)' }}></div>
        <div className="position-relative z-2 d-flex flex-column justify-content-center align-items-center h-100">
          <h1 className="display-3 fw-bold">BOOK HUB</h1>
          <Link to="/contact" className="btn btn-danger px-4 py-2 mt-3">Book a Order</Link>
        </div>
      </div>

   

    <div className="container my-5 about-page"data-aos="zoom-in">
      <h2 className="text-center mb-4"data-aos="zoom-in">📘 About Book Hub</h2>

      <p className="text-center mb-5 lead"data-aos="fade-right">
        At <strong>Book Hub</strong>, we believe books are more than just paper and ink — they are gateways to imagination, learning, and growth.
        Whether you’re a lifelong reader or just starting out, we’re here to help you discover your next great read.
      </p>

      <div className="row text-center g-4"data-aos="fade-right">
        <div className="col-md-3">
          <FaBookOpen size={40} className="mb-3 text-warning" />
          <h5>Vast Selection</h5>
          <p>Thousands of books across every genre. Find bestsellers, classics, and hidden gems all in one place.</p>
        </div>

        <div className="col-md-3">
          <FaGift size={40} className="mb-3 text-warning" />
          <h5>Easy Gifting</h5>
          <p>Surprise your loved ones with thoughtful book bundles or digital gift cards.</p>
        </div>

        <div className="col-md-3">
          <FaShippingFast size={40} className="mb-3 text-warning" />
          <h5>Quick Delivery</h5>
          <p>Fast, reliable shipping to every corner of India. Get your books delivered with care.</p>
        </div>

        <div className="col-md-3">
          <FaUsers size={40} className="mb-3 text-warning" />
          <h5>Reader Community</h5>
          <p>Join a growing community of readers. Share reviews, recommendations, and connect over books.</p>
        </div>
      </div>

      <div className="my-5 p-4 bg-light text-dark rounded"data-aos="flip-right">
        <h4 className="text-center mb-3">Our Mission</h4>
        <p className="text-center">
          <em>
            "To inspire a lifelong love of reading by making books accessible, affordable, and engaging for everyone."
          </em>
        </p>
      </div>

      <div className="text-center text-dark" data-aos="flip-right">
        <h5>From the Founders</h5>
        <p className="fst-italic mx-auto" style={{ maxWidth: "700px" }}>
          “Book Hub was born from a simple idea — to make reading joyful, accessible, and an everyday habit in the digital age.
          We’re on a mission to connect every reader with the right book.”
        </p>
      </div>
    </div>
  

    {/* Footer */}
        <footer>
          <div className="footer-content p-4 d-flex justify-content-around flex-wrap"data-aos="flip-right">
            <div className="footer-links">
              <h3>BOOK HUB</h3>
              <ul>
                <li><Link to="/">Home</Link></li>
                <li><Link to="/pro">Store</Link></li>
                <li><Link to="/about">About us</Link></li>
                <li><Link to="/contact">Find A Store</Link></li>
                <li><a href="#">Store Locator</a></li>
              </ul>
            </div>
                      <div className="footer-links">
              <h3>BOOK HUB</h3>
  
          <h5> Bookstores draws book lovers of all ages into a community where they can discover great books, engage with booklovers and meet their favourite literary personalities.
            </h5>
  </div>
  
            <div className="footer-links">
              <h3>SUPPORT</h3>
              <ul>
                <li><a href="#">Refund Policy</a></li>
                <li><a href="#">Shipping Policy</a></li>
                <li><a href="#">Track By Order</a></li>
                <li><a href="#">Privacy Policy</a></li>
                              <li><a href="#">Terms & Conditions</a></li>
  
              </ul>
            </div>
  
            <div className="footer-links">
              <h3>DEVELOPERS</h3>
              <ul>
                <li><a href="#">Support</a></li>
                <li><a href="#">Press</a></li>
                <li><a href="#">Legal</a></li>
                <li><a href="#">FAQs</a></li>
                <li><a href="#">Careers</a></li>
              </ul>
            </div>
  
            <div className="footer-links">
              <h4 className="text-white mb-3">Subscribe to Newsletter</h4>
              <p className="mb-3">Get latest offers & trends in your inbox.</p>
              <form className="d-flex flex-column flex-sm-row gap-2">
                <input type="email" className="form-control" placeholder="Enter your email" required />
                <button className="btn btn-danger">Subscribe</button>
              </form>
            </div>
          </div>
         <div className="footer-bottom"data-aos="flip-right">
                       <div className="icons"data-aos="flip-right">
                        <i className="bi bi-facebook"></i>
                        <i className="bi bi-linkedin"></i>
                        <i className="bi bi-pinterest"></i>
                        <i className="bi bi-whatsapp"></i>
                        <i className="bi bi-instagram"></i>
                      </div>
                         <p>BOOK HUB &copy; 2025 All rights reserved.</p>
                         </div>
        </footer>
      </>
    );
  }
  
  export default About;
  