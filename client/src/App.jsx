import './App.css'
import "./responsive.scss";
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import pagenotfound from "./assets/frontend_assets/404.jpg"
// components 
import Header from './components/header/Header'
import Home from './components/home/Home';
import About from "./pages/about/About";
import ContactUs from './pages/contact/Contact';
import Footer from './components/footer/Footer';
import Collection from './components/collection/Collection';
import Signup from './pages/authentication/signup/Signup';
import Login from './pages/authentication/login/Login';
import Search from './components/headicons/search/Search';
import ProductDetails from './components/productDetails/ProductDetails';
import Cart from './components/cart/Cart';
import { ToastContainer, toast } from 'react-toastify';

import { PrivateRoute, AdminRoute } from './ProtectedRouts';
import AdminLayout from './components/admin/Admin';
function App() {

  return (
    <>
      <BrowserRouter>
        <Header />
        <Routes>
          <Route path='/' element={<Home />} />
          <Route path='/about' element={<About />} />
          <Route path='/contact' element={<ContactUs />} />
          <Route path='/collections' element={<Collection />} />
          <Route path='/login' element={<Login />} />
          <Route path='/signup' element={<Signup />} />
          <Route path='/temp' element={<ProductDetails />} />


          {/* Protected User Routes */}
          <Route element={<PrivateRoute />}>
            <Route path='/cart' element={<Cart />} />
            {/* Add more protected user routes here */}
          </Route>

          {/* Admin Routes */}
          <Route element={<AdminRoute />}>
            <Route path='/admin' element={<AdminLayout />} />
            {/* Add more admin routes here */}
          </Route>

          <Route path='/*' element={<img src={pagenotfound} alt='page not found ' style={{ width: "100%", display: "block", margin: "0px auto" }} />} />

        </Routes>
        <Footer />
        <ToastContainer />
      </BrowserRouter>

    </>
  )
}

export default App
