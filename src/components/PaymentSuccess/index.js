import {Link} from 'react-router-dom'
import './index.css'

const PaymentSuccess = () => (
  <div className="payment-success-container">
    <img
      src="https://res.cloudinary.com/dvsamfblz/image/upload/v1769592688/check-circle.1_1_bxqxgj.png"
      alt="payment success"
      className="payment-success-image"
    />

    <h1>Payment Successful</h1>

    <p>
      Thank you for ordering <br />
      Your payment is successfully completed.
    </p>

    <Link to="/">
      <button type="button" className="go-home-button">
        Go to Home Page
      </button>
    </Link>
  </div>
)

export default PaymentSuccess
