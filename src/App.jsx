import { useState, useEffect } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Login from './Login'
import SignUp from './SignUp'
import ProductDetail from "./ProductDetail"
import AboutUs from './AboutUs'
import ContactUs from './ContactUs'
import Cart from './Cart'
import CategoryPage from './CategoryPage'
import axios from 'axios'
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom'



function App() {
  const [count, setCount] = useState(0)
  const [products, setProducts] = useState([]); 
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [cartItems, setCartItems] = useState([]); 


  useEffect(() => {
    const ProductApi = "https://fakestoreapi.com/products";
    
    axios.get(ProductApi)
      .then((res) => {
        
        console.log("Products Fetched:", res.data); 
        setProducts(res.data);
      })
      .catch((error) => {
        console.error("Error fetching products API:", error);
      });
  }, []); 

  const toggleSidebar = () => {
    setIsSidebarOpen(!isSidebarOpen);
  };
  
  const addToCart = (productToAdd) => {
    const existingItem = cartItems.find(item => item.id === productToAdd.id);

    if (existingItem) {
      setCartItems(
        cartItems.map(item =>
          item.id === productToAdd.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        )
      );
    } else {
      setCartItems([...cartItems, { ...productToAdd, quantity: 1 }]);
    }
  };

  const increaseQuantity = (productId) => {
    setCartItems(
      cartItems.map(item =>
        item.id === productId
          ? { ...item, quantity: item.quantity + 1 }
          : item
      )
    );
  };

  const decreaseQuantity = (productId) => {
    setCartItems(
      cartItems
        .map(item =>
          item.id === productId
            ? { ...item, quantity: item.quantity - 1 }
            : item
        )
        .filter(item => item.quantity > 0) 
    );
  };
  
  const clearCart = () => {
    setCartItems([]);
    alert("Order processed/cancelled and cart has been cleared!");
  };


  
  return (
    <BrowserRouter> 
    <div>
      <header className='hhh'>
        <button onClick={toggleSidebar}>&#9776;</button> 
        <div className='ha'>
        <Link to="/login">Login</Link> 
        <Link to="/signup">SignUp</Link> 
        <Link to="/">Home</Link>
        <Link to="/Cart">Cart ({cartItems.reduce((acc, item) => acc + item.quantity, 0)})</Link> 
        </div>
      </header>

      <div className={`sidebar ${isSidebarOpen ? 'open' : ''}`}>
        <button className="closebtn" onClick={toggleSidebar}>&times;</button>
        <Link to="/AboutUs" onClick={toggleSidebar}>About us</Link>
        <Link to="/ContactUs" onClick={toggleSidebar}>Contact us</Link>
      </div>

      <Routes>
          <Route path="/" element={
            <>
            <div className='parent'>
              <article className='ar1'>
                <div>
                  <h1>
                  <span className='w'>w</span>
                  <span className='e'>e</span>
                  <span className='l'>l</span>
                  <span className='c'>c</span>
                  <span className='o'>o</span>
                  <span className='m'>m</span>
                  <span className='ee'>e</span>
                  </h1>
                </div>
                <input className='i1' type="search" placeholder='search' />
                <h2>we can help you to find anything</h2>
              </article>



              <article className='lines'>
                <div className='line1'>
                  <img src="./img/download (1).jpg" alt="" />          
                  <img src="./img/download (2).jpg" alt="" />          
                  <img src="./img/download.jpg" alt="" />          
                  <img src="./img/images.jpg" alt="" />          
                  <img src="./img/images (1).jpg" alt="" />          
                  <img src="./img/images (2).jpg" alt="" /> 
                  <img src="./img/download (4).jpg" alt="" />          
                  <img src="./img/download (5).jpg" alt="" />          
                  <img src="./img/download (6).jpg" alt="" />          
                  <img src="./img/download (7).jpg" alt="" />          
                  <img src="./img/images (3).jpg" alt="" />          
                  <img src="./img/images (4).jpg" alt="" />          

                </div>

                <div className='line2'>
                  <img src="./img/download (4).jpg" alt="" />          
                  <img src="./img/download (5).jpg" alt="" />          
                  <img src="./img/download (6).jpg" alt="" />          
                  <img src="./img/download (7).jpg" alt="" />          
                  <img src="./img/images (3).jpg" alt="" />          
                  <img src="./img/images (4).jpg" alt="" /> 
                  <img src="./img/download (1).jpg" alt="" />          
                  <img src="./img/download (2).jpg" alt="" />          
                  <img src="./img/download.jpg" alt="" />          
                  <img src="./img/images.jpg" alt="" />          
                  <img src="./img/images (1).jpg" alt="" />          
                  <img src="./img/images (2).jpg" alt="" />                    


                </div>


              </article>


              <article className='ar2'>
                <div>
                <h2>
                  category
                </h2>
                </div>
                <div className='categ'>
                  <Link to="/category/jewelery"><img src="./img/OIP (4).webp" alt="" /><p>Jewelry</p></Link>
                  <Link to="/category/electronics"><img src="./img/download.webp" alt="" /><p>Elctronics</p></Link>
                  <Link to="/category/men's clothing"><img src="./img/OIP (3).webp" alt="" /><p>Men's Clothing</p></Link>
                  <Link to="/category/women's clothing"><img src="./img/OIP (5).webp" alt="" /><p>Women's Clothing</p></Link>
                  
                </div>
              </article>



              <article className='ar3'>
     <div>
       <h2>Our products</h2>
       {products.length === 0 && <p>Loading products...</p>}
      
<div className="prlist" >
     {products.map((product) => (
      <div key={product.id} className='pritem'> 
        <button onClick={() => addToCart(product)}>
          Add to Cart
        </button>
        <Link to={`/product/${product.id}`} className='pr-link'> 
          <img src={product.image} alt={product.title}  />
          <h4>{product.title}</h4>
          <p>Price: ${product.price}</p>
        </Link>

      </div>
    ))}
  </div>
    </div>


              </article>



              </div>


            </>
          } />
          <Route path="/login" element={<Login />} />
          <Route path="/SignUp" element={<SignUp />} />
          <Route path="/product/:id" element={<ProductDetail products={products} addToCart={addToCart} />} />
          <Route path="/Cart" element={<Cart cartItems={cartItems} increaseQuantity={increaseQuantity} decreaseQuantity={decreaseQuantity} clearCart={clearCart}/>} />          
          <Route path="/category/:categoryName" element={<CategoryPage products={products} addToCart={addToCart} />} />
          <Route path="/AboutUs" element={<AboutUs />} />
          <Route path="/ContactUs" element={<ContactUs />} />



      </Routes>
      

    </div>
    </BrowserRouter>
  )
}

export default App
