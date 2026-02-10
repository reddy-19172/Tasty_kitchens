import {Link, withRouter} from 'react-router-dom'
import Cookies from 'js-cookie'
import './index.css'

const Header = props => {
  const {history} = props

  const onClickLogout = () => {
    Cookies.remove('jwt_token')
    history.replace('/login')
  }

  return (
    <nav className="header-container">
      <div className="logo-container">
        <Link to="/" className="logo-link">
          <img
            src="https://res.cloudinary.com/dvsamfblz/image/upload/v1769270205/Frame_274_vqn8ty.png"
            alt="website logo"
            className="header-logo"
          />
        </Link>

        <h3 className="heading">Tasty Kitchens</h3>
      </div>

      <ul className="nav-items">
        <li className="nav-item">
          <Link to="/" className="nav-link">
            Home
          </Link>
        </li>

        <li className="nav-item">
          <Link to="/cart" className="nav-link">
            Cart
          </Link>
        </li>

        <li className="nav-item">
          <button
            type="button"
            className="logout-button"
            onClick={onClickLogout}
          >
            Logout
          </button>
        </li>
      </ul>
    </nav>
  )
}

export default withRouter(Header)
