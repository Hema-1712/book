
import { useState } from 'react'
import './App.css'
import AOS from 'aos';
import 'aos/dist/aos.css';


import React from "react";
import { BrowserRouter as Router ,Routes, Route, HashRouter } from "react-router-dom";
import About from './components/About';
import Contact  from './components/Contact';
import Pro from './components/Pro';
import Home from './components/Home';
import Gift from './components/Gift';
import Log from './components/Log';

import Sign from './components/Sign';
import Track from './components/Track';



function App() {
    const [count, setCount] = useState(0)

  return (
     <div style={{ backgroundColor: 'white', fontFamily:'sans-serif'}}>
              <HashRouter>
      <Routes>
       <Route path="/" element={<Home/>} />
        <Route path="/Pro" element={<Pro/>} />

        <Route path="/Track" element={<Track/>} />
        <Route path="/Gift" element={<Gift/>} />
        <Route path="/Sign" element={<Sign/>} />
      
        <Route path="/Log" element={<Log/>} />

        <Route path="/Contact" element={<Contact />} />
        <Route path="/About" element={<About/>} />

      </Routes>
    </HashRouter>
    </div>
  );
}

export default App;