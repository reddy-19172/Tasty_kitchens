import {Component} from 'react'
import Cookies from 'js-cookie'
import {BsChevronLeft, BsChevronRight} from 'react-icons/bs'

import Header from '../Header'
import Footer from '../Footer'
import OffersSlider from '../OffersSlider'
import RestaurantCard from '../RestaurantCard'
import LoaderView from '../LoaderView'

import './index.css'

const apiStatusConstants = {
  initial: 'INITIAL',
  loading: 'LOADING',
  success: 'SUCCESS',
  failure: 'FAILURE',
}

const sortByOptions = [
  {id: 0, displayText: 'Lowest', value: 'Lowest'},
  {id: 1, displayText: 'Highest', value: 'Highest'},
]

class Home extends Component {
  state = {
    offersList: [],
    restaurantsList: [],
    offersApiStatus: apiStatusConstants.initial,
    restaurantsApiStatus: apiStatusConstants.initial,
    activePage: 1,
    sortByValue: sortByOptions[0].value,
  }

  componentDidMount() {
    this.getOffers()
    this.getRestaurants()
  }

  getOffers = async () => {
    this.setState({offersApiStatus: apiStatusConstants.loading})

    const jwtToken = Cookies.get('jwt_token')
    const response = await fetch(
      'https://apis.ccbp.in/restaurants-list/offers',
      {
        headers: {Authorization: `Bearer ${jwtToken}`},
      },
    )

    const data = await response.json()

    if (response.ok === true) {
      this.setState({
        offersList: data.offers,
        offersApiStatus: apiStatusConstants.success,
      })
    }
  }

  getRestaurants = async () => {
    this.setState({restaurantsApiStatus: apiStatusConstants.loading})

    const {activePage, sortByValue} = this.state
    const jwtToken = Cookies.get('jwt_token')

    const limit = 9
    const offset = (activePage - 1) * limit

    const apiUrl = `https://apis.ccbp.in/restaurants-list?offset=${offset}&limit=${limit}&sort_by_rating=${sortByValue}`

    const response = await fetch(apiUrl, {
      headers: {Authorization: `Bearer ${jwtToken}`},
    })

    const data = await response.json()

    if (response.ok === true) {
      this.setState({
        restaurantsList: data.restaurants,
        restaurantsApiStatus: apiStatusConstants.success,
      })
    }
  }

  onChangeSortBy = event => {
    this.setState(
      {
        sortByValue: event.target.value,
        activePage: 1,
      },
      this.getRestaurants,
    )
  }

  onClickPrevPage = () => {
    this.setState(
      prevState => ({
        activePage:
          prevState.activePage > 1
            ? prevState.activePage - 1
            : prevState.activePage,
      }),
      this.getRestaurants,
    )
  }

  onClickNextPage = () => {
    this.setState(
      prevState => ({activePage: prevState.activePage + 1}),
      this.getRestaurants,
    )
  }

  renderOffers = () => {
    const {offersApiStatus, offersList} = this.state

    if (offersApiStatus === apiStatusConstants.loading) {
      return (
        <div data-testid="restaurants-offers-loader">
          <LoaderView />
        </div>
      )
    }

    if (offersApiStatus === apiStatusConstants.success) {
      return <OffersSlider offersList={offersList} />
    }

    return null
  }

  renderRestaurants = () => {
    const {restaurantsApiStatus, restaurantsList} = this.state

    if (restaurantsApiStatus === apiStatusConstants.loading) {
      return (
        <div data-testid="restaurants-list-loader">
          <LoaderView />
        </div>
      )
    }

    if (restaurantsApiStatus === apiStatusConstants.success) {
      return (
        <ul className="restaurants-list">
          {restaurantsList.map(each => (
            <RestaurantCard key={each.id} details={each} />
          ))}
        </ul>
      )
    }

    return null
  }

  render() {
    const {activePage, sortByValue} = this.state

    return (
      <>
        <Header />

        <div className="home-container">
          {this.renderOffers()}

          <div className="restaurants-header">
            <div>
              <h1 className="restaurants-title">Popular Restaurants</h1>
              <p className="restaurants-description">
                Select Your favourite restaurant special dish and make your day
                happy...
              </p>
            </div>

            <div className="sort-container">
              <p className="sort-text">Sort By</p>
              <select value={sortByValue} onChange={this.onChangeSortBy}>
                {sortByOptions.map(each => (
                  <option key={each.id} value={each.value}>
                    {each.displayText}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {this.renderRestaurants()}

          <div className="pagination-container">
            <button
              type="button"
              data-testid="pagination-left-button"
              onClick={this.onClickPrevPage}
            >
              <BsChevronLeft />
            </button>

            <span data-testid="active-page-number">{activePage}</span>

            <button
              type="button"
              data-testid="pagination-right-button"
              onClick={this.onClickNextPage}
            >
              <BsChevronRight />
            </button>
          </div>
        </div>

        <Footer />
      </>
    )
  }
}

export default Home
