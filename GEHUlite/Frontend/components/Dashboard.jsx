import React, { useState } from 'react';

export default function Dashboard({ user, onLogout }) {
  const [activeTab, setActiveTab] = useState('Dashboard');

  const navItems = [
    { id: 'Dashboard', icon: '🌍' },
    { id: 'Exams & Results', icon: '📊' },
    { id: 'Timetable', icon: '📅' },
    { id: 'Notices', icon: '📢' },
    { id: 'Clubs & Events', icon: '🎉' },
  ];

  const renderDashboardOverview = () => (
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '30px' }}>
      
      {/* Attendance Card */}
      <div className="glass-panel" style={{ padding: '30px', gridColumn: 'span 1' }}>
        <h3 style={{ marginBottom: '20px', color: '#ccc', fontWeight: 500 }}>Overall Attendance</h3>
        <div style={{ display: 'flex', alignItems: 'center', gap: '30px' }}>
          <div style={{ position: 'relative', width: '120px', height: '120px' }}>
            <svg width="120" height="120" viewBox="0 0 120 120">
              <circle cx="60" cy="60" r="50" fill="none" stroke="rgba(255,255,255,0.1)" strokeWidth="10" />
              <circle cx="60" cy="60" r="50" fill="none" stroke="#00f2fe" strokeWidth="10" 
                      strokeDasharray="314" strokeDashoffset="47" strokeLinecap="round" 
                      transform="rotate(-90 60 60)" />
            </svg>
            <div style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <h2 style={{ fontSize: '2rem' }}>85%</h2>
            </div>
          </div>
          <div>
            <p style={{ color: '#a0a0b0', marginBottom: '8px' }}>Status: <span style={{ color: '#4facfe' }}>Safe</span></p>
            <p style={{ fontSize: '0.9rem', color: '#888' }}>You can miss 5 more classes before falling below 75%.</p>
          </div>
        </div>
      </div>

      {/* Current CGPA */}
      <div className="glass-panel" style={{ padding: '30px', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
        <h3 style={{ marginBottom: '10px', color: '#ccc', fontWeight: 500 }}>Current CGPA</h3>
        <h1 className="gradient-text" style={{ fontSize: '3.5rem', margin: '0' }}>8.84</h1>
        <p style={{ color: '#a0a0b0', marginTop: '10px' }}>Top 15% of your class. Keep it up!</p>
      </div>

      {/* Important Notices */}
      <div className="glass-panel" style={{ padding: '30px', gridRow: 'span 2' }}>
        <h3 style={{ marginBottom: '20px', color: '#ccc', fontWeight: 500 }}>Recent Notices</h3>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
          {['Semester End Examination Form Date Extended', 'Hackathon 2026 Rescheduled', 'Fee Submission Deadline - 31st March'].map((notice, i) => (
            <div key={i} style={{ padding: '15px', background: 'rgba(255,255,255,0.03)', borderRadius: '12px', borderLeft: i === 0 ? '3px solid #ff4b4b' : '3px solid rgba(255,255,255,0.1)' }}>
              <p style={{ fontSize: '0.8rem', color: '#888', marginBottom: '5px' }}>{i === 0 ? 'Today' : '2 days ago'}</p>
              <p style={{ fontWeight: 500 }}>{notice}</p>
            </div>
          ))}
        </div>
        <button onClick={() => setActiveTab('Notices')} style={{ width: '100%', padding: '12px', background: 'rgba(255,255,255,0.05)', color: '#fff', border: 'none', borderRadius: '8px', cursor: 'pointer', marginTop: '20px', transition: '0.2s' }}>
          View All Notices
        </button>
      </div>

      {/* Upcoming Events */}
      <div className="glass-panel" style={{ padding: '30px', gridColumn: 'span 2' }}>
        <h3 style={{ marginBottom: '20px', color: '#ccc', fontWeight: 500 }}>Upcoming Classes & Events</h3>
        <div style={{ display: 'flex', gap: '20px', overflowX: 'auto', paddingBottom: '10px' }}>
          <div style={{ minWidth: '220px', background: 'rgba(255,255,255,0.03)', borderRadius: '12px', padding: '20px' }}>
            <p style={{ color: '#4facfe', fontSize: '0.9rem', marginBottom: '5px' }}>10:30 AM - 11:30 AM</p>
            <h4 style={{ fontSize: '1.1rem', marginBottom: '10px' }}>Data Structures</h4>
            <p style={{ color: '#888', fontSize: '0.9rem' }}>Room 402 • Prof. Sharma</p>
          </div>
          <div style={{ minWidth: '220px', background: 'rgba(255,255,255,0.03)', borderRadius: '12px', padding: '20px' }}>
            <p style={{ color: '#a18cd1', fontSize: '0.9rem', marginBottom: '5px' }}>02:00 PM - 05:00 PM</p>
            <h4 style={{ fontSize: '1.1rem', marginBottom: '10px' }}>Web Tech Lab</h4>
            <p style={{ color: '#888', fontSize: '0.9rem' }}>Lab 3 • Prof. Gupta</p>
          </div>
          <div style={{ minWidth: '220px', background: 'rgba(79,172,254,0.1)', border: '1px solid rgba(79,172,254,0.3)', borderRadius: '12px', padding: '20px' }}>
            <p style={{ color: '#00f2fe', fontSize: '0.9rem', marginBottom: '5px' }}>05:30 PM</p>
            <h4 style={{ fontSize: '1.1rem', marginBottom: '10px' }}>Avengers Team Meet</h4>
            <p style={{ color: '#888', fontSize: '0.9rem' }}>Library Discussion Room</p>
          </div>
        </div>
      </div>

    </div>
  );

  const renderContent = () => {
    switch(activeTab) {
      case 'Exams & Results':
        return (
          <div className="glass-panel" style={{ padding: '40px' }}>
            <h2 style={{ fontSize: '1.8rem', marginBottom: '20px' }}>📊 Previous Semester Results (3rd Sem)</h2>
            <div style={{ background: 'rgba(255,255,255,0.03)', padding: '20px', borderRadius: '12px' }}>
               <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left', color: '#ccc' }}>
                 <thead>
                   <tr style={{ borderBottom: '1px solid rgba(255,255,255,0.1)' }}>
                     <th style={{ padding: '12px' }}>Subject</th>
                     <th style={{ padding: '12px' }}>Credits</th>
                     <th style={{ padding: '12px' }}>Grade</th>
                   </tr>
                 </thead>
                 <tbody>
                   <tr style={{ borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
                     <td style={{ padding: '12px' }}>Data Structures</td><td style={{ padding: '12px' }}>4</td><td style={{ padding: '12px', fontWeight: 'bold' }}>A+</td>
                   </tr>
                   <tr style={{ borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
                     <td style={{ padding: '12px' }}>Computer Architecture</td><td style={{ padding: '12px' }}>3</td><td style={{ padding: '12px', fontWeight: 'bold' }}>A</td>
                   </tr>
                   <tr style={{ borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
                     <td style={{ padding: '12px' }}>Linear Algebra</td><td style={{ padding: '12px' }}>3</td><td style={{ padding: '12px', fontWeight: 'bold' }}>B+</td>
                   </tr>
                 </tbody>
               </table>
            </div>
            
            <div style={{ marginTop: '30px', padding: '20px', background: 'rgba(255,75,75,0.1)', borderLeft: '3px solid #ff4b4b', borderRadius: '8px' }}>
              <h4 style={{ color: '#fff', marginBottom: '10px' }}>Upcoming Final Exams</h4>
              <p style={{ color: '#ccc' }}>Your end semester exams are scheduled to start from 15th April 2026. Datesheet and Admit cards will be available for download here soon.</p>
            </div>
          </div>
        );
      case 'Timetable':
        return (
          <div className="glass-panel" style={{ padding: '40px' }}>
            <h2 style={{ fontSize: '1.8rem', marginBottom: '20px' }}>📅 Interactive Timetable</h2>
            <div style={{ display: 'flex', gap: '15px', flexWrap: 'wrap' }}>
              {['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'].map((day, ix) => (
                 <div key={day} style={{ flex: 1, minWidth: '200px', background: 'rgba(255,255,255,0.03)', padding: '20px', borderRadius: '12px', borderTop: ix === 0 ? '3px solid #4facfe' : 'none' }}>
                   <h3 style={{ marginBottom: '15px' }}>{day}</h3>
                   <div style={{ background: ix === 0 ? 'rgba(79,172,254,0.1)' : 'rgba(255,255,255,0.05)', padding: '10px', borderRadius: '8px', marginBottom: '10px', fontSize: '0.9rem' }}>
                     <strong>10:30 AM</strong><br/>Data Structures<br/><span style={{color:'#888', fontSize:'0.8rem'}}>Room 402</span>
                   </div>
                   <div style={{ background: 'rgba(255,255,255,0.05)', padding: '10px', borderRadius: '8px', fontSize: '0.9rem' }}>
                     <strong>11:30 AM</strong><br/>Microprocessors<br/><span style={{color:'#888', fontSize:'0.8rem'}}>Room 312</span>
                   </div>
                   <div style={{ background: 'rgba(255,255,255,0.05)', padding: '10px', borderRadius: '8px', fontSize: '0.9rem', marginTop: '10px' }}>
                     <strong>02:00 PM</strong><br/>Cloud Computing<br/><span style={{color:'#888', fontSize:'0.8rem'}}>Room 105</span>
                   </div>
                 </div>
              ))}
            </div>
          </div>
        );
      case 'Notices':
        return (
          <div className="glass-panel" style={{ padding: '40px' }}>
             <h2 style={{ fontSize: '1.8rem', marginBottom: '20px' }}>📢 Official Notices & Circulars</h2>
             <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
               {[
                 { title: 'Semester End Examination Form Date Extended', date: '21 March 2026', type: 'Urgent' },
                 { title: 'Hackathon 2026 Rescheduled Details', date: '19 March 2026', type: 'Event' },
                 { title: 'Fee Submission Deadline - 31st March', date: '19 March 2026', type: 'Administrative' },
                 { title: 'New Cloud Computing Elective Open for Registration', date: '15 March 2026', type: 'Academics' },
                 { title: 'Library Renovation - Block B Closed', date: '10 March 2026', type: 'Administrative' },
               ].map((notice, i) => (
                 <div key={i} style={{ padding: '20px', background: 'rgba(255,255,255,0.03)', borderRadius: '12px', borderLeft: notice.type === 'Urgent' ? '4px solid #ff4b4b' : '4px solid #4facfe' }}>
                   <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '10px' }}>
                     <span style={{ fontSize: '0.85rem', color: '#888' }}>{notice.date}</span>
                     <span style={{ fontSize: '0.85rem', color: notice.type === 'Urgent' ? '#ff4b4b' : '#4facfe', background: 'rgba(255,255,255,0.05)', padding: '3px 10px', borderRadius: '20px' }}>{notice.type}</span>
                   </div>
                   <h3 style={{ fontSize: '1.1rem', fontWeight: 500 }}>{notice.title}</h3>
                   <p style={{ marginTop: '10px', color: '#a0a0b0', fontSize: '0.9rem', cursor: 'pointer' }}>View complete document &rarr;</p>
                 </div>
               ))}
             </div>
          </div>
        );
      case 'Clubs & Events':
        return (
          <div className="glass-panel" style={{ padding: '40px' }}>
             <h2 style={{ fontSize: '1.8rem', marginBottom: '20px' }}>🎉 Clubs & Societies</h2>
             <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '25px' }}>
                <div style={{ background: 'rgba(255,255,255,0.03)', borderRadius: '15px', overflow: 'hidden' }}>
                   <div style={{ height: '120px', background: 'linear-gradient(45deg, #f093fb 0%, #f5576c 100%)' }}></div>
                   <div style={{ padding: '20px' }}>
                      <h3 style={{ marginBottom: '10px' }}>CodeX Club</h3>
                      <p style={{ color: '#a0a0b0', fontSize: '0.9rem', marginBottom: '15px' }}>The official algorithmic programming and competitive coding club of GEHU.</p>
                      <button className="btn-primary" style={{ width: '100%', padding: '10px', fontSize: '0.9rem' }}>Join Club</button>
                   </div>
                </div>
                <div style={{ background: 'rgba(255,255,255,0.03)', borderRadius: '15px', overflow: 'hidden' }}>
                   <div style={{ height: '120px', background: 'linear-gradient(120deg, #84fab0 0%, #8fd3f4 100%)' }}></div>
                   <div style={{ padding: '20px' }}>
                      <h3 style={{ marginBottom: '10px' }}>Robotics Society</h3>
                      <p style={{ color: '#a0a0b0', fontSize: '0.9rem', marginBottom: '15px' }}>Build embedded systems, IoT applications, and compete in bot wars.</p>
                      <button className="btn-primary" style={{ width: '100%', border: '1px solid #4facfe', background: 'transparent', color: '#4facfe', padding: '10px', fontSize: '0.9rem' }}>Already a Member</button>
                   </div>
                </div>
                <div style={{ background: 'rgba(255,255,255,0.03)', borderRadius: '15px', overflow: 'hidden' }}>
                   <div style={{ height: '120px', background: 'linear-gradient(120deg, #a18cd1 0%, #fbc2eb 100%)' }}></div>
                   <div style={{ padding: '20px' }}>
                      <h3 style={{ marginBottom: '10px' }}>Cultural Committee</h3>
                      <p style={{ color: '#a0a0b0', fontSize: '0.9rem', marginBottom: '15px' }}>Organize the grand annual fest and represent the university in arts.</p>
                      <button className="btn-primary" style={{ width: '100%', padding: '10px', fontSize: '0.9rem' }}>Join Club</button>
                   </div>
                </div>
             </div>
          </div>
        );
      case 'Dashboard':
      default:
        return renderDashboardOverview();
    }
  };

  return (
    <div className="app-container">
      {/* Sidebar */}
      <div className="sidebar glass-panel" style={{ margin: '20px 0 20px 20px', height: 'calc(100vh - 40px)', position: 'sticky', top: '20px' }}>
        <h2 style={{ fontSize: '1.8rem', marginBottom: '30px', textAlign: 'center' }}>
          GEHU <span className="gradient-text">Connect</span>
        </h2>

        {navItems.map(item => (
          <div 
            key={item.id}
            className={`nav-item ${activeTab === item.id ? 'active' : ''}`}
            onClick={() => setActiveTab(item.id)}
          >
            <span style={{ marginRight: '10px', fontSize: '1.2rem' }}>{item.icon}</span> {item.id}
          </div>
        ))}

        <div style={{ flex: 1 }}></div>

        <div className="nav-item" style={{ color: '#ff4b4b' }} onClick={onLogout}>
          <span style={{ marginRight: '10px', fontSize: '1.2rem' }}>🚪</span> Logout
        </div>
      </div>

      {/* Main Content Area */}
      <div className="main-content">
        <header style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '40px' }}>
          <div>
            <h1 style={{ fontSize: '2.4rem', fontWeight: 600 }}>
              {activeTab === 'Dashboard' ? `Welcome back, ${user?.name || 'Student'}! 👋` : activeTab}
            </h1>
            {activeTab === 'Dashboard' && (
              <p style={{ color: '#a0a0b0', marginTop: '5px' }}>Student ID: {user?.id} &nbsp;|&nbsp; B.Tech CSE</p>
            )}
          </div>
          <div style={{ width: '50px', height: '50px', borderRadius: '50%', background: 'linear-gradient(45deg, #00f2fe, #4facfe)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 'bold', fontSize: '1.2rem', color: '#fff' }}>
            {user?.name ? user.name.charAt(0) : 'S'}
          </div>
        </header>

        {renderContent()}
      </div>
    </div>
  );
}
