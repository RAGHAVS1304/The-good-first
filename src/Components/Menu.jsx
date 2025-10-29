import React from 'react'
import {data} from '../restApi.json'
import { useCart } from '../context/CartContext'
import { FaShoppingCart, FaCheck } from 'react-icons/fa'

const Menu = () => {
  const { addToCart, cartItems } = useCart();
  
  const isInCart = (dishId) => {
    return cartItems.some(item => item.id === dishId);
  };

  const handleAddToCart = (dish) => {
    addToCart(dish);
  };

  return (
    <>
      <section className='menu' id='menu'>
        <div className="container">
            <div className="heading_section">
                <h1 className="heading">POPULAR DISHES</h1>
                <p>Lorem ipsum dolor sit amet consectetur, adipisicing elit. Fuga, iusto dolorem! Voluptatibus ipsum nam mollitia architecto. Soluta pariatur eius et recusandae veritatis. Quasi, et molestias!</p>
            </div>
            <div className="dishes_container">
                {
                    data[0].dishes.map(element => (
                        <div className="card" key={element.id}>
                                <img src={element.image} alt={element.title} />
                                <h3>{element.title}</h3>
                                <div className="card-info">
                                    <span className="category-badge">{element.category}</span>
                                    <span className="price">${element.price.toFixed(2)}</span>
                                </div>
                                <button 
                                    className={`add-to-cart-btn ${isInCart(element.id) ? 'in-cart' : ''}`}
                                    onClick={() => handleAddToCart(element)}
                                >
                                    {isInCart(element.id) ? (
                                        <>
                                            <FaCheck /> Added to Cart
                                        </>
                                    ) : (
                                        <>
                                            <FaShoppingCart /> Add to Cart
                                        </>
                                    )}
                                </button>
                        </div>
                    ))
                }   
            </div>
        </div>
      </section>
    </>
  )
}

export default Menu