import {Component} from 'react'
import {Link} from 'react-router-dom'

import Header from '../Header'
import Footer from '../Footer'
import EmptyCart from '../EmptyCart'

import './index.css'

class Cart extends Component {
  state = {
    cartData: JSON.parse(localStorage.getItem('cartData')) || [],
  }

  updateCart = updatedData => {
    localStorage.setItem('cartData', JSON.stringify(updatedData))
    this.setState({cartData: updatedData})
  }

  increaseQuantity = id => {
    const {cartData} = this.state

    const updatedData = cartData.map(each =>
      each.id === id ? {...each, quantity: each.quantity + 1} : each,
    )

    this.updateCart(updatedData)
  }

  decreaseQuantity = id => {
    const {cartData} = this.state

    const updatedData = cartData
      .map(each =>
        each.id === id ? {...each, quantity: each.quantity - 1} : each,
      )
      .filter(each => each.quantity > 0)

    this.updateCart(updatedData)
  }

  renderCartItems = () => {
    const {cartData} = this.state

    const totalPrice = cartData.reduce(
      (sum, each) => sum + each.cost * each.quantity,
      0,
    )

    return (
      <div className="cart-container">
        <div className="cart-box">
          <div className="cart-header">
            <p>Item</p>
            <p>Quantity</p>
            <p>Price</p>
          </div>

          <ul className="cart-list">
            {cartData.map(each => (
              <li key={each.id} {...{testid: 'cartItem'}} className="cart-item">
                <div className="cart-item-info">
                  <img
                    src={each.image_url}
                    alt="cart item"
                    className="cart-item-image"
                  />
                  <p className="cart-item-name">{each.name}</p>
                </div>

                <div className="cart-counter">
                  <button
                    type="button"
                    {...{testid: 'decrement-quantity'}}
                    onClick={() => this.decreaseQuantity(each.id)}
                  >
                    -
                  </button>

                  <p {...{testid: 'item-quantity'}}>{each.quantity}</p>

                  <button
                    type="button"
                    {...{testid: 'increment-quantity'}}
                    onClick={() => this.increaseQuantity(each.id)}
                  >
                    +
                  </button>
                </div>

                <p className="cart-price">₹{each.cost * each.quantity}.00</p>
              </li>
            ))}
          </ul>

          <div className="cart-total">
            <h1>Order Total:</h1>
            <p {...{testid: 'total-price'}}>₹{totalPrice}.00</p>
          </div>

          <Link to="/payment-success">
            <button type="button" className="place-order-btn">
              Place Order
            </button>
          </Link>
        </div>
      </div>
    )
  }

  render() {
    const {cartData} = this.state

    return (
      <>
        <Header />
        {cartData.length === 0 ? <EmptyCart /> : this.renderCartItems()}
        <Footer />
      </>
    )
  }
}

export default Cart
