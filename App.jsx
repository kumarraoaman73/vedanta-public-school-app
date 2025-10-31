import React, {useState} from 'react'
import { Routes, Route, useNavigate } from 'react-router-dom'
import RoleSelector from './components/RoleSelector'
import DemoLogin from './components/DemoLogin'
import Dashboard from './components/Dashboard'
import Splash from './components/Splash'
import data from './data/demoData'

export default function App(){
  const [role, setRole] = useState(null)
  const [user, setUser] = useState(null)
  const navigate = useNavigate()
  return (
    <div className='app-shell'>
      <Routes>
        <Route path='/' element={<Splash/>} />
        <Route path='/select-role' element={<RoleSelector onSelect={(r)=>{setRole(r); navigate('/login')}} />} />
        <Route path='/login' element={<DemoLogin role={role} onLogin={(u)=>{setUser(u); navigate('/dashboard')}} />} />
        <Route path='/dashboard' element={<Dashboard role={role} user={user} data={data} />} />
      </Routes>
    </div>
  )
}
