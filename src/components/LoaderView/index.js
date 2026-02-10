import './index.css'

const LoaderView = props => {
  const {testId} = props

  return (
    <div
      className="loader-container"
      data-testid={testId !== undefined ? testId : undefined}
    >
      <img
        src="https://res.cloudinary.com/dvsamfblz/image/upload/v1769275975/Loading_navq6r.png"
        alt="loader"
        className="loader-image"
      />
    </div>
  )
}

export default LoaderView
