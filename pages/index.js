import { useState } from 'react'
import { useRouter } from 'next/router'

export default function Home() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const router = useRouter()

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    const res = await fetch('/api/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password })
    })
    const data = await res.json()
    if (res.ok) {
      router.push('/dashboard')
    } else {
      setError(data.message || 'Login failed')
    }
  }

  return (
    <div className="container">
      <div className="card">
        <div className="header">
          <div className="logo">Automation Playground</div>
          <div>Practice for Selenium | Cypress | Playwright</div>
        </div>

        <h2>Login</h2>
        <form onSubmit={handleSubmit}>
          <div className="form-row">
            <input className="input" placeholder="Email" value={email} onChange={e => setEmail(e.target.value)} />
          </div>
          <div className="form-row">
            <input type="password" className="input" placeholder="Password" value={password} onChange={e => setPassword(e.target.value)} />
          </div>
          <div className="form-row">
            <button className="button" type="submit">Login</button>
          </div>
          {error && <div className="error" role="alert">{error}</div>}
        </form>

        <hr style={{margin:'18px 0'}} />
        <div>
          <strong>Test credentials</strong>
          <div>email: <code>admin@email.com</code></div>
          <div>password: <code>admin@123</code></div>
        </div>
      </div>
    </div>
  )
}
