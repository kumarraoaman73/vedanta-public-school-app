import React from 'react'
export default function RoleSelector({onSelect}){
  const roles = [
    {id:'student',label:'Student',desc:'Access courses, AI Mentor, portfolio'},
    {id:'teacher',label:'Teacher',desc:'Manage classes, grade assignments'},
    {id:'parent',label:'Parent',desc:'Track child progress & payments'},
    {id:'admin',label:'Admin',desc:'Manage school operations'}
  ]
  return (
    <div className="container card">
      <div className="header">
        <div className="logo">V</div>
        <div>
          <div className="brand">Vedanta Public School</div>
          <div className="small">Select your role to continue</div>
        </div>
      </div>
      <div className="role-grid">
        {roles.map(r=>(
          <div key={r.id} className="role-card" onClick={()=>onSelect(r.id)}>
            <div style={{fontWeight:700}}>{r.label}</div>
            <div className="small">{r.desc}</div>
          </div>
        ))}
      </div>
      <div className="footer small">Powered by Aman</div>
    </div>
  )
}
