import {Component} from 'react'
import {Redirect} from 'react-router-dom'
import Cookies from 'js-cookie'
import {AiFillStar} from 'react-icons/ai'

import Header from '../Header'
import Footer from '../Footer'
import LoaderView from '../LoaderView'
import FoodItem from '../FoodItem'

import './index.css'

const apiStatusConstants = {
  initial: 'INITIAL',
  loading: 'LOADING',
  success: 'SUCCESS',
  failure: 'FAILURE',
}

class RestaurantDetails extends Component {
  state = {
    restaurantDetails: {},
    foodItemsList: [],
    apiStatus: apiStatusConstants.initial,
  }

  componentDidMount() {
    this.getRestaurantDetails()
  }

  addToCart = foodItem => {
    let cartData = JSON.parse(localStorage.getItem('cartData')) || []

    const itemIndex = cartData.findIndex(each => each.id === foodItem.id)

    if (foodItem.quantity === 0) {
      cartData = cartData.filter(each => each.id !== foodItem.id)
    } else if (itemIndex !== -1) {
      cartData[itemIndex].quantity = foodItem.quantity
    } else {
      cartData.push(foodItem)
    }

    localStorage.setItem('cartData', JSON.stringify(cartData))
  }

  getRestaurantDetails = async () => {
    this.setState({apiStatus: apiStatusConstants.loading})

    const jwtToken = Cookies.get('jwt_token')
    const {match} = this.props
    const {id} = match.params

    const response = await fetch(
      `https://apis.ccbp.in/restaurants-list/${id}`,
      {
        headers: {Authorization: `Bearer ${jwtToken}`},
      },
    )

    const data = await response.json()

    if (response.ok) {
      const restaurantDetails = {
        id: data.id,
        name: data.name,
        cuisine: data.cuisine,
        imageUrl: data.image_url,
        location: data.location,
        rating: data.rating,
        reviewsCount: data.reviews_count,
        costForTwo: data.cost_for_two,
      }

      const foodItemsList = data.food_items.map(each => ({
        id: each.id,
        name: each.name,
        cost: each.cost,
        image_url: each.image_url,
        rating: each.rating,
      }))

      this.setState({
        restaurantDetails,
        foodItemsList,
        apiStatus: apiStatusConstants.success,
      })
    }
  }

  renderSuccessView = () => {
    const {restaurantDetails, foodItemsList} = this.state
    const {
      name,
      cuisine,
      location,
      rating,
      reviewsCount,
      costForTwo,
      imageUrl,
    } = restaurantDetails

    return (
      <>
        {/* ✅ FIXED BANNER STRUCTURE */}
        <div className="restaurant-banner">
          <img
            src={imageUrl}
            alt="restaurant"
            className="restaurant-banner-image"
          />

          <div className="restaurant-banner-content">
            <h1 className="banner-name">{name}</h1>
            <p className="banner-cuisine">{cuisine}</p>
            <p className="banner-location">{location}</p>

            <div className="banner-stats">
              <div className="rating-box">
                <AiFillStar className="star-icon" />
                <p className="rating-text">{rating}</p>
                <p className="reviews-text">({reviewsCount})</p>
              </div>

              <div className="cost-box">
                <p className="cost-text">{costForTwo}</p>
                <p className="cost-label">Cost for two</p>
              </div>
            </div>
          </div>
        </div>

        <ul className="food-items-list">
          {foodItemsList.map(each => (
            <FoodItem
              key={each.id}
              details={each}
              onAddToCart={this.addToCart}
            />
          ))}
        </ul>
      </>
    )
  }

  render() {
    const jwtToken = Cookies.get('jwt_token')
    const {apiStatus} = this.state

    if (jwtToken === undefined) {
      return <Redirect to="/login" />
    }

    return (
      <>
        <Header />

        <div className="restaurant-details-container">
          {apiStatus === apiStatusConstants.loading && (
            <div data-testid="restaurant-details-loader">
              <LoaderView />
            </div>
          )}

          {apiStatus === apiStatusConstants.success && this.renderSuccessView()}
        </div>

        <Footer />
      </>
    )
  }
}

export default RestaurantDetails
