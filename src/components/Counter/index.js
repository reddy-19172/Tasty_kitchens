import {Component} from 'react'
import './index.css'

class Counter extends Component {
  state = {quantity: 0}

  componentDidMount() {
    const {foodItemDetails} = this.props
    const cartData = JSON.parse(localStorage.getItem('cartData')) || []
    const item = cartData.find(each => each.id === foodItemDetails.id)

    if (item) {
      this.setState({quantity: item.quantity})
    }
  }

  updateStorage = quantity => {
    const {foodItemDetails} = this.props
    let cartData = JSON.parse(localStorage.getItem('cartData')) || []

    if (quantity === 0) {
      cartData = cartData.filter(each => each.id !== foodItemDetails.id)
    } else {
      const index = cartData.findIndex(each => each.id === foodItemDetails.id)

      if (index === -1) {
        cartData.push({
          id: foodItemDetails.id,
          name: foodItemDetails.name,
          cost: foodItemDetails.cost,
          quantity,
          imageUrl: foodItemDetails.image_url, // ✅
        })
      } else {
        cartData[index].quantity = quantity
      }
    }

    localStorage.setItem('cartData', JSON.stringify(cartData))
  }

  render() {
    const {quantity} = this.state

    return quantity === 0 ? (
      <button onClick={() => this.updateStorage(1)}>Add</button>
    ) : (
      <div>
        <button
          testid="decrement-count"
          onClick={() => this.updateStorage(quantity - 1)}
        >
          -
        </button>
        <p testid="active-count">{quantity}</p>
        <button
          testid="increment-count"
          onClick={() => this.updateStorage(quantity + 1)}
        >
          +
        </button>
      </div>
    )
  }
}

export default Counter
