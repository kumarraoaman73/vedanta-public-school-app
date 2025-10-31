import React from 'react'
import { useNavigate } from 'react-router-dom'
export default function DemoLogin({role,onLogin}){
  const nav = useNavigate()
  const demoUsers = {
    student: [{name:'Aman Rao',cls:'10A'},{name:'Balu Kumar',cls:'9B'},{name:'Ashish Kumar',cls:'8A'},{name:'Shudhanshu Kumar',cls:'9A'}],
    teacher: [{name:'Mr. Wilson Shah'}],
    parent: [{name:'Parent - Rao'}],
    admin: [{name:'Admin'}]
  }
  const handleDemo = (u)=>{
    onLogin(u)
  }
  return (
    <div className="container card">
      <div className="header">
        <div className="logo">V</div>
        <div>
          <div className="brand">Vedanta Public School</div>
          <div className="small">Demo login — role: {role || 'none'}</div>
        </div>
      </div>
      <div style={{marginTop:18}}>
        <div style={{fontWeight:700}}>Demo Accounts</div>
        <div className="small">Click any user to enter dashboard (demo bypass enabled)</div>
        <div style={{marginTop:12,display:'flex',gap:8,flexWrap:'wrap'}}>
          {(demoUsers[role]||[]).map((u,idx)=>(
            <div key={idx} className="role-card" onClick={()=>handleDemo(u)} style={{flex:'0 0 220px'}}>
              <div style={{fontWeight:700}}>{u.name || u}</div>
              <div className="small">{u.cls || ''}</div>
            </div>
          ))}
        </div>
      </div>
      <div style={{marginTop:12}}>
        <button className="button" onClick={()=>nav('/select-role')}>Back</button>
      </div>
      <div className="footer small">Powered by Aman</div>
    </div>
  )
}
