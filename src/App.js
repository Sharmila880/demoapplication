import logo from './logo.svg';
import './App.css';
import { BrowserRouter as Router, Route, Routes, Link } from 'react-router-dom';
import Homepage from './Components/Homepage/homepage';
import Dashboard from './Components/Dashboard/dashboard';
import Login from './Components/Login/login';
import Registration from './Components/Registration/registration';

function App() {
  return (
<Router>
      <div className="App">
        {/* Simple Navigation Menu */}
        <nav>
          <Link to="/homepage">Home</Link> |{" "}
          <Link to="/login">Login</Link> |{" "}
          <Link to="/register">Register</Link> |{" "}
          <Link to="/dashboard">Dashboard</Link>
        </nav>

        {/* Define Routes */}
        <Routes>
         <Route path="/" element={<Homepage />} />
         <Route path="/homepage" element={<Homepage />} />
         <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Registration />} />
        </Routes>
      </div>
    </Router>
  )
}

export default App;
