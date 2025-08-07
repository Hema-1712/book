
import React, { useEffect , useState} from 'react';
import { FaSearch, FaShoppingBag } from 'react-icons/fa';
import '../assets/style/style.css';
import icon from '../assets/images/logo.png';
import { Link } from 'react-router-dom';
import AOS from 'aos';
import 'aos/dist/aos.css';
import gimage from '../assets/images/gif.webp';
import image1 from '../assets/images/g1.jpg';
import image2 from '../assets/images/g2.jpg';
import image3 from '../assets/images/g3.jpg';
import image4 from '../assets/images/g4.avif';
import image5 from '../assets/images/g5.avif';
import image6 from '../assets/images/g6.avif';
import image7 from '../assets/images/g7.avif';
import image8 from '../assets/images/g8.avif';
import image9 from '../assets/images/g9.avif';

function Gift() {
  useEffect(() => {
    AOS.init({
      duration: 1000, // animation duration
      once: true,     // animation only once
    });
  }, []);
  const galleryImages = [
    { src:image1
       },
    { src: image2 },
    { src: image3 },
    { src: image4 },
    { src: image5 },
    { src: image6 },
      { src: image7 },
    { src: image8 },
        { src: image9 },

  ];
  return (
      <>
        {/* Navbar */}
        <nav className="navbar navbar-expand-lg px-3" style={{ backgroundColor: 'gold' }} data-aos="flip-right">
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
  
    <div className="container-fluid mt-5 mb-5"data-aos="zoom-in">
      <img src={gimage} alt="book image" className='img-fluid'/>

    </div>
    <div className="container mt-1 "data-aos="zoom-in">
      <h2 className="text-center text-dark fw-bold mb-4"data-aos="zoom-in">Our Gallery</h2>
      <p className="text-center text-dark mb-5"data-aos="zoom-in">Glimpse into our Gift Cards transformations.</p>

      <div className="row g-4" data-aos="zoom-in">
        {galleryImages.map((img, index) => (
          <div className="col-sm-6 col-md-4" key={index}>
            <div className="gallery-img-wrapper shadow-sm">
              <img
                src={img.src}
                alt='image'
                className="img-fluid rounded"
              />
              <p className="text-center mt-2 text-muted small">{img.alt}</p>
            </div>
          </div>
        ))}
      </div>
    </div>

    {/* Footer */}
        <footer>
          <div className="footer-content p-4 d-flex justify-content-around flex-wrap" data-aos="flip-right">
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
         <div className="footer-bottom" data-aos="flip-right">
                       <div className="icons" data-aos="flip-right">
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
  
  export default Gift;
  