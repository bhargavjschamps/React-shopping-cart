import React from 'react';
import { Link } from 'react-router-dom';

const Cart = ({ cart, setCart }) => {
  return (
    <>
    <div className="container my-5" style={{ width: '54%' }}>
      {cart.length === 0 ? (
       <>
       <div className='text-center'>
        <h1>Your Cart is Empty</h1>
        <Link to={'/'} className='btn btn-warning'>Continue shoping...</Link>
       </div>
       </>
      ) : (
        cart.map((product, index) => (
          <div key={index} className="card mb-3">
            <div className="row g-0">
              <div className="col-md-4 d-flex align-items-center justify-content-center">
                <img
                  src={product.imgSrc}
                  className="img-fluid rounded-start"
                  alt={product.title}
                  style={{ maxHeight: '200px' }}
                />
              </div>
              <div className="col-md-8">
                <div className="card-body text-center">
                  <h5 className="card-title">{product.title}</h5>
                  <p className="card-text">{product.description}</p>
                  <button className="btn btn-primary mx-2">{product.price} ₹</button>
                  <button className="btn btn-warning">Buy Now</button>
                </div>
              </div>
            </div>
          </div>
        ))
      )}
    </div>
    {
      cart.length!=0 && (
        <div className="container text-center my-5" style={{display:'flex',justifyContent:'center',alignItems:'center'}}>
      <button className='btn btn-warning mx-5'>Checkout</button>
       <button onClick={()=>setCart("")} className='btn btn-danger'>clear cart</button>
    </div>
      )
    }
    
    </>
  );
};

export default Cart;
