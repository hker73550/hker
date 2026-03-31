import { useState } from 'react'
import { useAuth } from '../../context/AuthContext'
import Navbar from '../../components/Navbar'
import './Dashboard.css'

interface Product {
  id: string
  name: string
  price: number
  quantity: number
}

interface Distributor {
  id: string
  name: string
  email: string
  status: 'active' | 'inactive'
}

export default function CompanyDashboard() {
  const { user, logout } = useAuth()
  const [products, setProducts] = useState<Product[]>([
    { id: '1', name: 'Product A', price: 100, quantity: 50 },
    { id: '2', name: 'Product B', price: 150, quantity: 30 },
  ])

  const [distributors, setDistributors] = useState<Distributor[]>([
    { id: '1', name: 'Dist A', email: 'dist-a@example.com', status: 'active' },
    { id: '2', name: 'Dist B', email: 'dist-b@example.com', status: 'active' },
  ])

  const [activeTab, setActiveTab] = useState<'products' | 'distributors'>('products')

  return (
    <div className="dashboard">
      <Navbar userName={user?.name || ''} onLogout={logout} />
      
      <div className="dashboard-content">
        <div className="dashboard-header">
          <h1>Company Dashboard</h1>
          <p>Manage products and distributors</p>
        </div>

        <div className="tabs">
          <button 
            className={`tab-button ${activeTab === 'products' ? 'active' : ''}`}
            onClick={() => setActiveTab('products')}
          >
            Products
          </button>
          <button 
            className={`tab-button ${activeTab === 'distributors' ? 'active' : ''}`}
            onClick={() => setActiveTab('distributors')}
          >
            Distributors
          </button>
        </div>

        {activeTab === 'products' && (
          <div className="tab-content">
            <div className="section-header">
              <h2>Products</h2>
              <button className="btn-primary">+ Add Product</button>
            </div>
            
            <div className="products-grid">
              {products.map(product => (
                <div key={product.id} className="product-card">
                  <h3>{product.name}</h3>
                  <p className="price">₹{product.price}</p>
                  <p className="quantity">Stock: {product.quantity}</p>
                  <div className="card-actions">
                    <button className="btn-small">Edit</button>
                    <button className="btn-small btn-danger">Delete</button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'distributors' && (
          <div className="tab-content">
            <div className="section-header">
              <h2>Distributors</h2>
              <button className="btn-primary">+ Add Distributor</button>
            </div>

            <div className="distributors-table">
              <table>
                <thead>
                  <tr>
                    <th>Name</th>
                    <th>Email</th>
                    <th>Status</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {distributors.map(dist => (
                    <tr key={dist.id}>
                      <td>{dist.name}</td>
                      <td>{dist.email}</td>
                      <td>
                        <span className={`status ${dist.status}`}>{dist.status}</span>
                      </td>
                      <td>
                        <button className="btn-small">Edit</button>
                        <button className="btn-small btn-danger">Remove</button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
