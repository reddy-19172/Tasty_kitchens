import {Link} from 'react-router-dom'
import './index.css'

const NotFound = () => (
  <div className="not-found-container">
    <img
      src="https://res.cloudinary.com/dvsamfblz/image/upload/v1769276023/erroring_1_ee3knf.png"
      alt="not found"
      className="not-found-image"
    />

    <h1 className="not-found-heading">Page Not Found</h1>

    <p className="not-found-description">
      We are sorry, the page you requested could not be found
    </p>

    <Link to="/">
      <button type="button" className="home-page-button">
        Home Page
      </button>
    </Link>
  </div>
)

export default NotFound
