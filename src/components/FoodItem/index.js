import {useState} from 'react'
import {AiFillStar} from 'react-icons/ai'
import './index.css'

const FoodItem = props => {
  const {details, onAddToCart} = props

  const {id, name, cost, image_url: imageUrl, rating} = details

  const [quantity, setQuantity] = useState(0)

  const onClickAdd = () => {
    setQuantity(1)
    onAddToCart({
      id,
      name,
      cost,
      quantity: 1,
      image_url: imageUrl,
    })
  }

  const onIncrement = () => {
    const updatedQty = quantity + 1
    setQuantity(updatedQty)
    onAddToCart({
      id,
      name,
      cost,
      quantity: updatedQty,
      image_url: imageUrl,
    })
  }

  const onDecrement = () => {
    const updatedQty = quantity - 1
    setQuantity(updatedQty)
    onAddToCart({
      id,
      name,
      cost,
      quantity: updatedQty,
      image_url: imageUrl,
    })
  }

  return (
    <li className="food-item" {...{testid: 'foodItem'}}>
      <img src={imageUrl} alt="food item" className="food-image" />

      <div className="food-info">
        <h1 className="food-name">{name}</h1>

        <p className="food-cost">{cost}</p>

        <p className="food-rating">
          <AiFillStar className="star-icon" />
          {rating}
        </p>

        {quantity === 0 ? (
          <button type="button" className="add-btn" onClick={onClickAdd}>
            Add
          </button>
        ) : (
          <div className="counter">
            <button
              type="button"
              {...{testid: 'decrement-count'}}
              onClick={onDecrement}
            >
              -
            </button>

            <p {...{testid: 'active-count'}}>{quantity}</p>

            <button
              type="button"
              {...{testid: 'increment-count'}}
              onClick={onIncrement}
            >
              +
            </button>
          </div>
        )}
      </div>
    </li>
  )
}

export default FoodItem
