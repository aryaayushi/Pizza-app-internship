
import React from 'react';
import Home1 from './screens/Home1';
import {
  BrowserRouter as Router,
  Routes,
  Route
  
} from "react-router-dom";
import Login1 from './screens/Login1';
// import '../node_modules/bootstrap-dark-5/dist/css/bootstrap-dark.min.css';
import '../node_modules/bootstrap/dist/js/bootstrap.bundle';
// import '../node_modules/bootstrap/dist/js/bootstrap.bundle.min.js';
import Signup from './screens/Signup.js';
import { CartProvider } from './components/ContextReducer.js';
import Myorder from './screens/Myorder.js';

{/* <Routes></Routes>.js'; */}
export default function App() {
  return (
    <CartProvider>
    <Router>
       <div>
         <Routes>
          <Route exact path="/" element={<Home1/>}/>
           <Route exact path="/login" element={<Login1/>}/>
           <Route exact path="/createuser" element={<Signup/>}/>
            <Route exact path="/myorder" element={<Myorder/>}/>
           

         </Routes>
      </div>
    </Router>
    </CartProvider>
  );
}
