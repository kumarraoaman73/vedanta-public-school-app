import React, {useState} from 'react'
import AIChat from './AIChat'

export default function Dashboard({role,user,data}){
  const [showChat,setShowChat] = useState(false)
  const demoUser = user || {name: (role==='student'?'Aman Rao':'Guest')}
  const stats = data.stats
  return (
    <div className="container">
      <div className="header" style={{justifyContent:'space-between'}}>
        <div style={{display:'flex',alignItems:'center',gap:12}}>
          <div className="logo">V</div>
          <div>
            <div style={{fontWeight:800}}>{role?role.toUpperCase():'USER'} Dashboard</div>
            <div className="small">Welcome, {demoUser.name}</div>
          </div>
        </div>
        <div style={{display:'flex',alignItems:'center',gap:8}}>
          <div className="badge">AmanBot</div>
        </div>
      </div>

      <div style={{marginTop:16}} className="grid">
        <div>
          <div className="card" style={{marginBottom:12}}>
            <h3>Quick Overview</h3>
            <p className="small">Summary data to show how the demo behaves</p>
            <div style={{display:'flex',gap:12,marginTop:12}}>
              <div className="card" style={{flex:1}}>
                <div style={{fontSize:22,fontWeight:800}}>{stats.totalStudents}</div>
                <div className="small">Students</div>
              </div>
              <div className="card" style={{flex:1}}>
                <div style={{fontSize:22,fontWeight:800}}>{stats.teachers}</div>
                <div className="small">Teachers</div>
              </div>
              <div className="card" style={{flex:1}}>
                <div style={{fontSize:22,fontWeight:800}}>₹{stats.revenue} / mo</div>
                <div className="small">Revenue</div>
              </div>
            </div>
          </div>

          <div className="card" style={{marginBottom:12}}>
            <h3>Role Specific Panel</h3>
            {role==='student' && (
              <div>
                <p><strong>Attendance:</strong> 96%</p>
                <p><strong>Next Class:</strong> Physics - 10:30 AM</p>
                <p><strong>Tasks:</strong> 3 pending</p>
              </div>
            )}
            {role==='teacher' && (
              <div>
                <p><strong>Class:</strong> 9A, 10A</p>
                <p><strong>Pending Assignments:</strong> 12</p>
              </div>
            )}
            {role==='parent' && (
              <div>
                <p><strong>Child:</strong> Aman Rao (10A)</p>
                <p><strong>Fees Due:</strong> ₹12,000</p>
              </div>
            )}
            {role==='admin' && (
              <div>
                <p><strong>Approvals:</strong> 3 pending</p>
                <p><strong>System Health:</strong> OK</p>
              </div>
            )}
          </div>
        </div>

        <div>
          <div className="card">
            <h3>Notifications</h3>
            <ul>
              <li>Math test on Friday</li>
              <li>Bus route update</li>
              <li>New research submission approved</li>
            </ul>
          </div>

          <div className="card" style={{marginTop:12}}>
            <h3>People (sample)</h3>
            <ul>
              <li>Aman Rao — Student</li>
              <li>Balu Kumar — Student</li>
              <li>Ashish Kumar — Student</li>
              <li>Shudhanshu Kumar — Student</li>
              <li>Mr. Wilson Shah — Teacher</li>
            </ul>
          </div>
        </div>
      </div>

      <button className="chat-fab" onClick={()=>setShowChat(s=>!s)}>{showChat?'Close AmanBot':'Open AmanBot'}</button>
      {showChat && <AIChat onClose={()=>setShowChat(false)} user={demoUser} />}
      <div className="footer small" style={{marginTop:12}}>Powered by Aman</div>
    </div>
  )
}
