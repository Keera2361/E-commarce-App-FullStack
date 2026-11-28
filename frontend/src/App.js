import './App.css';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import 'bootstrap/dist/css/bootstrap.min.css';
import Header from './components/Header.jsx';
import Home from './components/Home.jsx';
import Footer from './components/Footer.jsx';
import Login from './components/screens/Login.jsx';
import Signup from './components/screens/Signup.jsx';
import ProductDetails from './components/screens/ProductDetails.jsx';
import CartScreen from './components/screens/CartScreen.jsx';
import ShippingScreen from './components/screens/ShippingScreen.jsx';
import PaymentScreen from './components/screens/PaymentScreen.jsx';
import PlaceOrderScreen from './components/screens/PlaceOrderScreen.jsx';
import OrderScreen from './components/screens/OrderScreen.jsx';
import ProfileScreen from './components/screens/ProfileScreen.jsx';
import AdminProductListScreen from './components/screens/AdminProductListScreen.jsx';
import AdminProductEditScreen from './components/screens/AdminProductEditScreen.jsx';
import AdminOrderListScreen from './components/screens/AdminOrderListScreen.jsx';
import AdminUserListScreen from './components/screens/AdminUserListScreen.jsx';
import AdminUserEditScreen from './components/screens/AdminUserEditScreen.jsx';
import { Container } from 'react-bootstrap';

function App() {
  return (
    <>
      <Router>
        <Header />
        <main>
          <Container>
            <Routes>
              <Route path='/' element={<Home />} />
              <Route path='/product/:id' element={<ProductDetails />} />
              <Route path='/cart' element={<CartScreen />} />
              <Route path='/signup' element={<Signup />} />
              <Route path='/login' element={<Login />} />
              <Route path='/shipping' element={<ShippingScreen />} />
              <Route path='/payment' element={<PaymentScreen />} />
              <Route path='/placeorder' element={<PlaceOrderScreen />} />
              <Route path='/order/:id' element={<OrderScreen />} />
              <Route path='/profile' element={<ProfileScreen />} />

              {/* Admin Routes */}
              <Route path='/admin/productlist' element={<AdminProductListScreen />} />
              <Route path='/admin/product/:id/edit' element={<AdminProductEditScreen />} />
              <Route path='/admin/orderlist' element={<AdminOrderListScreen />} />
              <Route path='/admin/userlist' element={<AdminUserListScreen />} />
              <Route path='/admin/user/:id/edit' element={<AdminUserEditScreen />} />
            </Routes>
          </Container>
        </main>
        <Footer />
      </Router>
    </>
  );
}

export default App;
