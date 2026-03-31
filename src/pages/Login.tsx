import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth, type UserRole } from '../context/AuthContext'
import './Login.css'

export default function Login() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [selectedRole, setSelectedRole] = useState<UserRole>('customer')
  const { login } = useAuth()
  const navigate = useNavigate()

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    login(email, password, selectedRole)
    navigate(`/${selectedRole}`)
  }

  return (
    <div className="login-container">
      <div className="login-box">
        <h1>Supply Chain App</h1>
        <p className="login-subtitle">Select your role and login</p>

        <form onSubmit={handleSubmit}>
          <div className="role-selector">
            <label className={`role-option ${selectedRole === 'company' ? 'active' : ''}`}>
              <input 
                type="radio" 
                value="company" 
                checked={selectedRole === 'company'}
                onChange={(e) => setSelectedRole(e.target.value as UserRole)}
              />
              <span className="role-label">Company/Admin</span>
            </label>
            <label className={`role-option ${selectedRole === 'distributor' ? 'active' : ''}`}>
              <input 
                type="radio" 
                value="distributor" 
                checked={selectedRole === 'distributor'}
                onChange={(e) => setSelectedRole(e.target.value as UserRole)}
              />
              <span className="role-label">Distributor</span>
            </label>
            <label className={`role-option ${selectedRole === 'customer' ? 'active' : ''}`}>
              <input 
                type="radio" 
                value="customer" 
                checked={selectedRole === 'customer'}
                onChange={(e) => setSelectedRole(e.target.value as UserRole)}
              />
              <span className="role-label">Customer</span>
            </label>
          </div>

          <div className="form-group">
            <label>Email</label>
            <input 
              type="email" 
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email"
              required
            />
          </div>

          <div className="form-group">
            <label>Password</label>
            <input 
              type="password" 
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter your password"
              required
            />
          </div>

          <button type="submit" className="login-button">Login</button>
        </form>

        <p className="demo-note">Demo: Use any email/password to login</p>
      </div>
    </div>
  )
}
