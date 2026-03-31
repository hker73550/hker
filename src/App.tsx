import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { AuthProvider } from './context/AuthContext'
import Login from './pages/Login'
import CompanyDashboard from './pages/company/Dashboard'
import DistributorPortal from './pages/distributor/Portal'
import CustomerApp from './pages/customer/App'
import ProtectedRoute from './components/ProtectedRoute'
import './App.css'

function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <Routes>
          <Route path="/login" element={<Login />} />
          
          <Route 
            path="/company/*" 
            element={<ProtectedRoute requiredRole="company"><CompanyDashboard /></ProtectedRoute>} 
          />
          
          <Route 
            path="/distributor/*" 
            element={<ProtectedRoute requiredRole="distributor"><DistributorPortal /></ProtectedRoute>} 
          />
          
          <Route 
            path="/customer/*" 
            element={<ProtectedRoute requiredRole="customer"><CustomerApp /></ProtectedRoute>} 
          />
          
          <Route path="/" element={<Navigate to="/login" />} />
        </Routes>
      </AuthProvider>
    </BrowserRouter>
  )
}

export default App
