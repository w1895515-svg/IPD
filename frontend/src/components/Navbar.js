import { Link } from 'react-router-dom'
import { useLogout } from '../hooks/useLogout'
import { useAuthContext } from '../hooks/useAuthContext'

const Navbar = () => {
  const { logout } = useLogout()
  const { user } = useAuthContext()

  const handleClick = () => {
    logout()
  }

  return (
    <header>
      <div className="container">
        <Link to="/">
          <h1>LearnWise</h1>
        </Link>

         <Link to="/Subject">
          Subject
        </Link>

         <Link to="/PracticeTests">
          PracticeTests
        </Link>

        <Link to="/ProgressTracker">
          ProgressTracker
        </Link>

        <Link to="/AiTutor">
          AiTutor
        </Link>

        <Link to="/Timetable">
          Timetable
        </Link>

       
        <Link to="/Dashboard">
          Dashboard
        </Link>


        <nav>
          {user && (
            <div>
              <span>{user.email}</span>
              <button onClick={handleClick}>Logout</button>
            </div>
          )}

          {!user && (
            <div>
              <Link to="/login">Login</Link>
              <Link to="/signup">Sign Up</Link>
            </div>
          )}
        </nav>
      </div>
    </header>
  )
}

export default Navbar
