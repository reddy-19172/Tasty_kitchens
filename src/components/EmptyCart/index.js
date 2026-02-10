import {Link} from 'react-router-dom'
import './index.css'

const EmptyCart = () => (
  <div className="empty-cart-container">
    <img
      src="https://res.cloudinary.com/dvsamfblz/image/upload/v1769275850/cooking_1_u1dxkb.png"
      alt="empty cart"
    />

    <h1>No Order Yet!</h1>

    <p>Your cart is empty. Add something from the menu.</p>

    <Link to="/">
      <button type="button">Order Now</button>
    </Link>
  </div>
)

export default EmptyCart
