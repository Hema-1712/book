
import React, { useEffect , useState} from 'react';
import { FaSearch, FaShoppingBag, FaShippingFast, FaCertificate, FaUser, FaLightbulb, FaUndo} from 'react-icons/fa';
import '../assets/style/style.css';
import icon from '../assets/images/logo.png';
import { Link } from 'react-router-dom';
import AOS from 'aos';
import 'aos/dist/aos.css';
import image1 from '../assets/images/s1.png';
import image2 from '../assets/images/s2.png';
import image3 from '../assets/images/s3.png';
import image4 from '../assets/images/s4.png';
import image5 from '../assets/images/s5.png';
import image6 from '../assets/images/s6.png';
import aboutImg from '../assets/images/a3.avif';
import category1 from '../assets/images/c4.webp';
import category2 from '../assets/images/c3.webp';
import category3 from '../assets/images/c5.avif';
import gimage from '../assets/images/gif.webp';

function Home() {
  useEffect(() => {
    AOS.init({
      duration: 1000, // animation duration
      once: true,     // animation only once
    });
  }, []);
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
               <div className="d-flex gap-3 align-items-center justify-content-center ">
          <FaSearch style={{ cursor: 'pointer' }} />
          <FaShoppingBag style={{ cursor: 'pointer' }} />
        </div>
            </div>
           
          </div>
           
      </nav>
        {/* Navbar */}
  <div id="manualCarousel" className="carousel slide mt-4" data-bs-ride="carousel" data-aos="slide-down" >
          <div className="carousel-inner">
            <div className="carousel-item active">
              <img src={image1} className="img-fluid" alt="Slide 1" />
            </div>
            <div className="carousel-item">
              <img src={image2} className="img-fluid" alt="Slide 2" />
            </div>
            <div className="carousel-item">
              <img src={image3} className="img-fluid" alt="Slide 3" />
            </div>
            <div className="carousel-item">
              <img src={image4} className="img-fluid" alt="Slide 4" />
            </div>
             <div className="carousel-item">
              <img src={image5} className="img-fluid" alt="Slide 5" />
            </div>
             <div className="carousel-item">
              <img src={image6} className="img-fluid" alt="Slide 5" />
            </div>
          </div>
  
          <button className="carousel-control-prev" type="button" data-bs-target="#manualCarousel" data-bs-slide="prev">
            <span className="carousel-control-prev-icon"></span>
          </button>
          <button className="carousel-control-next" type="button" data-bs-target="#manualCarousel" data-bs-slide="next">
            <span className="carousel-control-next-icon"></span>
          </button>
  
          <div className="carousel-indicators">
            <button type="button" data-bs-target="#manualCarousel" data-bs-slide-to="0" className="active"></button>
            <button type="button" data-bs-target="#manualCarousel" data-bs-slide-to="1"></button>
            <button type="button" data-bs-target="#manualCarousel" data-bs-slide-to="2"></button>
                        <button type="button" data-bs-target="#manualCarousel" data-bs-slide-to="3"></button>
                        <button type="button" data-bs-target="#manualCarousel" data-bs-slide-to="4"></button>
                        <button type="button" data-bs-target="#manualCarousel" data-bs-slide-to="5"></button>

          </div>
        </div>


   
      
        <div className="container" data-aos="fade-up">
          <h1 className="display-4 fw-bold">Welcome to Book Hub</h1>
          <p className="lead">Explore your next great read – Fiction, Self-help, Academic & more</p>
          <Link to="/pro" className="btn btn-warning mt-3">Shop Now</Link>
        </div>

      {/* Featured Categories */}
      <section className="py-5 bg-light" data-aos="flip-left">
        <div className="container text-center">
          <h2 className="mb-4">📚 Featured Categories</h2>
          <div className="row">
            <div className="col-md-4" data-aos="zoom-in">
              <img src={category1} alt="Fiction" className="img-fluid rounded" />
              <h5 className="mt-3">Fiction</h5>
            </div>
            <div className="col-md-4" data-aos="zoom-in">
              <img src={category2} alt="Self Help" className="img-fluid rounded" />
              <h5 className="mt-3">Self-Help</h5>
            </div>
            <div className="col-md-4" data-aos="zoom-in">
              <img src={category3} alt="Academic" className="img-fluid rounded" />
              <h5 className="mt-3">Academic</h5>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="py-5" data-aos="flip-right">
        <div className="container d-flex flex-wrap align-items-center">
          <div className="col-md-6" data-aos="fade-right">
            <img src={aboutImg} alt="About Us" className="img-fluid rounded" />
          </div>
          <div className="col-md-6 ps-md-5" data-aos="fade-left">
            <h2>About Book Hub</h2>
            <p>
              Book Hub is your one-stop shop for books of every genre and interest. From fiction to non-fiction, we deliver happiness to book lovers across the country. 
              Discover bestsellers, rare finds, and personalized recommendations — all under one roof.
            </p>
            <Link to="/about" className="btn btn-outline-primary">Read More</Link>
          </div>
        </div>
      </section>
     <div className="container-fluid mt-5 mb-5"data-aos="zoom-in">
           <img src={gimage} alt="book image" className='img-fluid'/>
               <Link to="/gift" className="btn btn-warning mt-3">ORDER NOW</Link>

         </div>

      {/* Call to Action */}
      <section className="bg-warning text-dark text-center py-5 mb-5" data-aos="fade-up">
        <div className="container">
          <h3 className="fw-bold">Ready to Dive into a New World?</h3>
          <p>Browse our exclusive collection and find your next favorite book!</p>
          <Link to="/pro" className="btn btn-dark">Browse Books</Link>
        </div>
      </section>
    
 {/* Feature Highlights */}
<section className="py-5 bg-white" data-aos="flip-left">
  <div className="container" data-aos="flip-left">
    <div className="row text-center" data-aos="flip-left">
      <div className="col-md-2 col-6 mb-4" data-aos="fade-up">
        <i className="fas fa-shipping-fast fa-2x mb-2"></i>
        <p>4-5 Days Express Delivery</p>
      </div>
      <div className="col-md-2 col-6 mb-4" data-aos="fade-up" data-aos-delay="100">
        <i className="fas fa-certificate fa-2x mb-2"></i>
        <p>100% Authentic Products</p>
      </div>
      <div className="col-md-2 col-6 mb-4" data-aos="fade-up" data-aos-delay="200">
        <i className="fas fa-users fa-2x mb-2"></i>
        <p>1 Lakh +Happy Readers</p>
      </div>
      <div className="col-md-2 col-6 mb-4" data-aos="fade-up" data-aos-delay="300">
        <i className="fas fa-lightbulb fa-2x mb-2"></i>
        <p>Expertly Curated</p>
      </div>
      <div className="col-md-2 col-6 mb-4" data-aos="fade-up" data-aos-delay="400">
        <i className="fas fa-undo fa-2x mb-2"></i>
        <p>Easy Return & Prompt Support</p>
      </div>
    </div>
  </div>
</section>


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
  
  export default Home;
  