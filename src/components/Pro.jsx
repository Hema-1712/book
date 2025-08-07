
import React, { useEffect , useState} from 'react';
import { FaSearch, FaShoppingBag } from 'react-icons/fa';
import '../assets/style/style.css';
import icon from '../assets/images/logo.png';
import { Link } from 'react-router-dom';
import AOS from 'aos';
import 'aos/dist/aos.css';
import image1 from '../assets/images/c1.webp';
import image2 from '../assets/images/c2.webp';
import image3 from '../assets/images/c7.webp';
import book1 from '../assets/images/b1.webp';
import book2 from '../assets/images/b2.webp';
import book3 from '../assets/images/b3.webp';
import book4 from '../assets/images/b4.webp';
import book5 from '../assets/images/b5.webp';
import book6 from '../assets/images/b6.webp';
import book7 from '../assets/images/b7.webp';
import book8 from '../assets/images/b8.webp';
import book9 from '../assets/images/b9.webp';
import book10 from '../assets/images/b10.webp';
import book11 from '../assets/images/b11.webp';
import book12 from '../assets/images/b12.webp';
import book13 from '../assets/images/b13.webp';
import book14 from '../assets/images/b14.webp';
import book15 from '../assets/images/b15.webp';
import book16 from '../assets/images/b16.webp';
import book17 from '../assets/images/b17.webp';
import book18 from '../assets/images/b18.webp';
import book19 from '../assets/images/b19.webp';
import book20 from '../assets/images/b20.webp';

function Pro() {
  useEffect(() => {
    AOS.init({
      duration: 1000, // animation duration
      once: true,     // animation only once
    });
  }, []);
  const books = [
  {
    image: book1,
    title: "I Want to Die but I Want to Eat Tteokbokki",
    author: "Sehee Baek",
    price: 339,
    originalPrice: 399,
  },
  {
    image: book2,
    title: "Ikigai: Japanese secret to long life",
    author: "Hector Garcia",
    price: 509,
    originalPrice: 599,
  },
  {
    image: book3,
    title: "Atomic Habits [Paperback]",
    author: "James Clear",
    price: 764,
    originalPrice: 899,
  },
  {
    image: book4,
    title: "The Palace of Illusions",
    author: "Chitra Banerjee Divakaruni",
    price: 424,
    originalPrice: 499,
  },
   {
    image: book5,
    title: "Diary Of a Wimpy Kid",
    author: "Jeff Kinney",
    price: 509,
    originalPrice: 599,
  }, {
    image: book6,
    title: "Cat Kid Comic Club",
    author: "Dav Pilkey",
    price: 600,
    originalPrice: 699,
  }, {
    image: book7,
    title: "The   Wimpy Kid Movie",
    author: "Jeff Kinney",
    price: 594,
    originalPrice: 799,
  }, {
    image: book9,
    title: "The Alchemist",
    author: "Paulo Coelho",
    price: 339,
    originalPrice: 499,
  }, {
    image: book8,
    title: "Percy Jackson",
    author: " Rick Riordan",
    price: 324,
    originalPrice: 499,
  }, {
    image: book10,
    title: "Here,There And Everywhere",
    author: "Sudha Moorthy",
    price: 424,
    originalPrice: 499,
  }, {
    image: book11,
    title: "Twisted Lies",
    author: "Ana Huang",
    price: 509,
    originalPrice: 599,
  }, {
    image: book12,
    title: "Hidden Hindu",
    author: "Akshat Gupta",
    price: 212,
    originalPrice: 259,
  }, {
    image: book13,
    title: "Thinking Fast And Slow",
    author: "Daniel Kahneman",
    price: 679,
    originalPrice: 799,
  }, {
    image: book14,
    title: "Boost Your Sales",
    author: "Ron Volper",
    price: 424,
    originalPrice: 499,
  }, {
    image: book15,
    title: "Principles Life And Woman",
    author: "Ray Dalio",
    price: 1424,
    originalPrice: 1599,
  }, {
    image: book16,
    title: "80/20 Principle",
    author: "Chitra Banerjee Divakaruni",
    price: 424,
    originalPrice: 569,
  }, 
   {
    image: book17,
    title: "A Good  Girl Guide",
    author: "Holly Jackson",
    price: 424,
    originalPrice: 509,
  },  {
    image: book18,
    title: "Ikigai For Teens",
    author:"Hector Garcia",
    price: 324,
    originalPrice: 459,
  },  {
    image: book19,
    title: "If He Had Been With Me",
    author: "Laura Nowlin",
    price: 509,
    originalPrice: 569,
  },  {
    image: book20,
    title: "Powerful Back",
    author: "Lauren Roberts",
    price: 509,
    originalPrice: 569,
  }, 
   
];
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
  <div id="manualCarousel" className="carousel slide mt-5 mb-5" data-bs-ride="carousel" data-aos="slide-down" >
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
                      
            </div>
          </div>
 




    <div className="container my-5" data aos="zoom-out">
      <div className="row" data aos="zoom-out">
        {books.map((book, index) => (
          <div className="col-md-3 col-sm-6 mb-4 text-center" key={index} data aos="zoom-out">
            <img
              src={book.image}
              alt={book.title}
              className="img-fluid mb-2"
              style={{ height: "250px", objectFit: "cover" }}
            />
            <p className="fw-bold"data aos="zoom-out">{book.title}</p>
            <p className="text-primary" data aos="zoom-out">{book.author}</p>
            <p>
              ₹{book.price}{" "}
              <span className="text-muted text-decoration-line-through">
                ₹{book.originalPrice}
              </span>{" "}
              <span className="text-success"data aos="zoom-out">(15%)</span>
            </p>
            <button className="btn btn-outline-dark"data aos="zoom-out">ADD TO BAG</button>
          </div>
        ))}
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
  
  export default Pro;
  