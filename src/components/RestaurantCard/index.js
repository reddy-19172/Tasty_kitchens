import {Link} from 'react-router-dom'
import {AiFillStar} from 'react-icons/ai'

import './index.css'

const RestaurantCard = ({details}) => {
  const {
    id,
    name,
    cuisine,
    image_url: imageUrl,
    user_rating: userRating,
  } = details

  return (
    <li className="restaurant-card" {...{testid: 'restaurant-item'}}>
      <Link to={`/restaurant/${id}`} className="restaurant-link">
        <img src={imageUrl} alt="restaurant" className="restaurant-image" />

        <div className="restaurant-info">
          <h1 className="restaurant-name">{name}</h1>
          <p className="restaurant-cuisine">{cuisine}</p>

          <div className="rating-container">
            <AiFillStar className="star-icon" />
            <p className="rating-text">{userRating.rating}</p>
            <h1 className="reviews-text">({userRating.total_reviews})</h1>
          </div>
        </div>
      </Link>
    </li>
  )
}

export default RestaurantCard
