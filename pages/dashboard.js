import { useEffect, useState } from 'react'
import { useRouter } from 'next/router'

export default function Dashboard() {
  const [user, setUser] = useState(null)
  const router = useRouter()

  useEffect(()=>{
    fetch('/api/whoami').then(r=>r.json()).then(d=>{
      if(!d?.authenticated) router.push('/')
      else setUser(d.user)
    })
  },[])

  if (!user) return <div className="container"><div className="card">Loading...</div></div>

  return (
    <div className="container">
      <div className="card">
        <div className="header">
          <div className="logo">Automation Playground</div>
          <div>Welcome</div>
        </div>
        <h2 data-testid="welcome">Welcome, {user.name}</h2>
        <p>This is a mirror app for testing automation practice. Replace text easily in code.</p>

        <h3>Practice Pages</h3>
        <ul>
          <li><a href="/forms">Forms Practice</a></li>
          <li><a href="/alerts">Alerts Practice</a></li>
          <li><a href="/tables">Tables Practice</a></li>
        </ul>
      </div>
    </div>
  )
}
