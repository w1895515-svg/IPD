const ProgressTracker = () => {
  const maths = 100
  const english = 59
  const science = 20
  const history = 48

  return (
    <div>
  
      <div className="progress-tracker">
        <h3>Mathematics</h3>
        <div className="progress-bar">
          <div
            className="progress-fill"
            style={{ width: `${maths}%` }}
          />
        </div>
        <p>{maths}% Progress</p>
      </div>


      <div className="progress-tracker">
        <h3>English</h3>
        <div className="progress-bar">
          <div
            className="progress-fill"
            style={{ width: `${english}%` }}
          />
        </div>
        <p>{english}% Progress</p>
      </div>

      
      <div className="progress-tracker">
        <h3>Science</h3>
        <div className="progress-bar">
          <div
            className="progress-fill"
            style={{ width: `${science}%` }}
          />
        </div>
        <p>{science}% Progress</p>
      </div>

      
      <div className="progress-tracker">
        <h3>History</h3>
        <div className="progress-bar">
          <div
            className="progress-fill"
            style={{ width: `${history}%` }}
          />
        </div>
        <p>{history}% Progress</p>
      </div>
    </div>
  )
}

export default ProgressTracker
