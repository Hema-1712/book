
import React, { useEffect , useState} from 'react';
import { FaSearch, FaShoppingBag } from 'react-icons/fa';
import '../assets/style/style.css';
import icon from '../assets/images/logo.png';
import { Link } from 'react-router-dom';
import AOS from 'aos';
import 'aos/dist/aos.css';

function Log() {
  useEffect(() => {
    AOS.init({
      duration: 1000, // animation duration
      once: true,     // animation only once
    });
  }, []);
   const [formData, setFormData] = useState({
    email: '',
    password: ''
  });

  const [error, setError] = useState('');

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const { email, password } = formData;

    if (!email || !password) {
      setError("Please fill in all fields.");
      return;
    }

    setError('');
    console.log("Logging in with:", formData);
    // TODO: Add authentication logic here
    alert('Logged in successfully!');
  };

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
  <div className="container text-white mt-5 mb-5"data-aos="flip-right">
      <div className="bg-dark shadow p-4 rounded mx-auto" style={{ maxWidth: '400px' }}data-aos="flip-right">
        <h3 className="text-center text-light mb-4"data-aos="flip-right">BOOK HUB Login</h3>
        {error && <div className="alert alert-danger"data-aos="flip-right">{error}</div>}

        <form onSubmit={handleSubmit}>
          <div className="mb-3"data-aos="flip-right">
            <label className="form-label">Email address</label>
            <input
              type="email"
              className="form-control"
              name="email"
              value={formData.email}
              onChange={handleChange}
              required
            />
          </div>

          <div className="mb-3"data-aos="flip-right">
            <label className="form-label">Password</label>
            <input
              type="password"
              className="form-control"
              name="password"
              value={formData.password}
              onChange={handleChange}
              required
            />
          </div>

          <button type="submit" className="btn btn-dark w-100"data-aos="flip-right">Log In</button>
        </form>

        <p className="text-center mt-3">
          Don’t have an account? <Link to="/sign" >
                    SIGN UP</Link>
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
  
  export default Log;
  