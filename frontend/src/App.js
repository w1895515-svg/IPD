import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { useAuthContext } from './hooks/useAuthContext'

// pages & components
import Home from './pages/Home'
import Login from './pages/Login'
import Signup from './pages/Signup'
import Navbar from './components/Navbar'
import Subject from './pages/Subject'
import PracticeTests from './pages/PracticeTests'
import ProgressTracker from './components/ProgressTracker'
import Timetable from './components/Timetable'
import Dashboard from './pages/Dashboard'

function App() {
  const { user } = useAuthContext()

  return (
    <div className="App">
      <BrowserRouter>
        <Navbar />

        <div className="pages">
          <Routes>
            <Route
              path="/"
              element={ <Home /> }
            />

             <Route
              path="/Subject"
              element={<Subject />}
            />

              <Route
              path="/PracticeTests"
              element={<PracticeTests />}
            />

             <Route
              path="/ProgressTracker"
              element={<ProgressTracker />}
            />

              <Route
              path="/Timetable"
              element={<Timetable />}
            />

            <Route
            path="/dashboard"
            element={<Dashboard />}
            />



            <Route
              path="/login"
              element={!user ? <Login /> : <Navigate to="/" />}
            />

            <Route
              path="/signup"
              element={!user ? <Signup /> : <Navigate to="/" />}
            />

          </Routes>
        </div>
      </BrowserRouter>
    </div>
  )
}

export default App
