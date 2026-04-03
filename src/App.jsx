import { NavLink, Route, Routes } from 'react-router-dom'
import './App.css'

import Dashboard from './dashboard'
import Claims from './claims'
import Subscription from './subscrition'
import Health from './health'
import BillerQueue from './Biller Queue' // 

function App() {
  return (
    <div className='app'>

      {/*  SIDEBAR */}
      <div className='sidebar'>
        <img src="./Oval.svg" alt="" />
        <h3>VENTES</h3>

        <NavLink to="/dashboard">Dashboard</NavLink>
        <NavLink to="/claims">Claims</NavLink>
        <NavLink to="/biller">Biller Queue</NavLink>
        <NavLink to="/subscription">Subscription</NavLink>
        <NavLink to="/health">Health</NavLink>
      </div>

      {/*  RIGHT SIDE */}
      <div className='main'>

        {/* HEADER */}
        <div className='header'>
          <h2>Overview</h2>

          <div className='right'>
            <input type="text" placeholder="Search..." />
            <img src="./image.png" className="icon" />
            <img src="./Bitmap.png" className="avatar" />
            <p>Danielle Campbell </p>
          </div>
        </div>

        {/*  CONTENT */}
        <div className='content'>
          <Routes>
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/claims" element={<Claims />} />
            <Route path="/biller" element={<BillerQueue />} />
            <Route path="/subscription" element={<Subscription />} />
            <Route path="/health" element={<Health />} />
          </Routes>
        </div>

      </div>
    </div>
  )
}

export default App
