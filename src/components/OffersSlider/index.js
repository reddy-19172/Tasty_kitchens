import Slider from 'react-slick'
import './index.css'

const sliderSettings = {
  dots: true,
  infinite: true,
  speed: 500,
  slidesToShow: 1,
  slidesToScroll: 1,
  autoplay: true,
  autoplaySpeed: 3000,
  arrows: false,
}

const OffersSlider = props => {
  const {offersList} = props

  return (
    <div className="offers-slider-container">
      <Slider {...sliderSettings}>
        {offersList.map(each => (
          <div key={each.id} className="offer-slide">
            <img src={each.image_url} alt="offer" className="offer-image" />
          </div>
        ))}
      </Slider>
    </div>
  )
}

export default OffersSlider
