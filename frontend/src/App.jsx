import { useState } from 'react'
import './App.css'
import Login from './auth/Login.jsx';
import Register from './auth/Register.jsx';
import AvailableCourses from './courses/AvailableCourses.jsx';

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      {/* <Register/> */}
      {/* <Login/> */}
      <AvailableCourses/>
    </>
  )
}

export default App