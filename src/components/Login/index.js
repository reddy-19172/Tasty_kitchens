import {Component} from 'react'
import {Redirect} from 'react-router-dom'
import Cookies from 'js-cookie'

import './index.css'

class Login extends Component {
  state = {
    username: '',
    password: '',
    showError: false,
    errorMsg: '',
  }

  onChangeUsername = event => {
    this.setState({username: event.target.value})
  }

  onChangePassword = event => {
    this.setState({password: event.target.value})
  }

  onSubmitSuccess = jwtToken => {
    Cookies.set('jwt_token', jwtToken, {expires: 30})
    const {history} = this.props
    history.replace('/')
  }

  onSubmitFailure = () => {
    this.setState({
      showError: true,
      errorMsg: 'Username or password is invalid',
    })
  }

  submitForm = async event => {
    event.preventDefault()

    const {username, password} = this.state

    if (username === '' || password === '') {
      this.onSubmitFailure()
      return
    }

    const userDetails = {username, password}
    const options = {
      method: 'POST',
      body: JSON.stringify(userDetails),
    }

    const response = await fetch('https://apis.ccbp.in/login', options)
    const data = await response.json()

    if (response.ok === true) {
      this.onSubmitSuccess(data.jwt_token)
    } else {
      this.setState({
        showError: true,
        errorMsg: data.error_msg,
      })
    }
  }

  render() {
    const {username, password, showError, errorMsg} = this.state
    const jwtToken = Cookies.get('jwt_token')

    if (jwtToken !== undefined) {
      return <Redirect to="/" />
    }

    return (
      <div className="login-container">
        <div className="login-left">
          <form className="login-form" onSubmit={this.submitForm}>
            <div className="center-container">
              <img
                src="https://res.cloudinary.com/dvsamfblz/image/upload/v1769270205/Frame_274_vqn8ty.png"
                alt="website logo"
                className="login-logo"
              />

              <h1 className="login-main-heading">Tasty Kitchens</h1>
              <h1 className="login-heading">Login</h1>
            </div>

            <label htmlFor="username" className="login-label">
              USERNAME
            </label>
            <input
              id="username"
              type="text"
              className="login-input"
              value={username}
              onChange={this.onChangeUsername}
            />

            <label htmlFor="password" className="login-label">
              PASSWORD
            </label>
            <input
              id="password"
              type="password"
              className="login-input"
              value={password}
              onChange={this.onChangePassword}
            />

            <button type="submit" className="login-button">
              Login
            </button>

            {showError && <p className="error-message">{errorMsg}</p>}
          </form>
        </div>

        <div className="login-right">
          <img
            src="https://res.cloudinary.com/dvsamfblz/image/upload/v1769270216/ceff20e8367d1981f2a409a617ac848670d29c7e_1_jywvjz.jpg"
            alt="website login"
            className="login-side-image"
          />
        </div>
      </div>
    )
  }
}

export default Login
