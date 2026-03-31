import { useState } from 'react'
import { useAuth } from '../../context/AuthContext'
import Navbar from '../../components/Navbar'
import './Portal.css'

interface Order {
  id: string
  productName: string
  quantity: number
  status: 'pending' | 'received' | 'sold'
  date: string
}

interface Inventory {
  id: string
  productName: string
  quantity: number
  price: number
}

export default function DistributorPortal() {
  const { user, logout } = useAuth()
  const [activeTab, setActiveTab] = useState<'inventory' | 'orders'>('inventory')

  const [inventory, setInventory] = useState<Inventory[]>([
    { id: '1', productName: 'Product A', quantity: 20, price: 100 },
    { id: '2', productName: 'Product B', quantity: 15, price: 150 },
  ])

  const [orders, setOrders] = useState<Order[]>([
    { id: '1', productName: 'Product A', quantity: 5, status: 'pending', date: '2024-01-15' },
    { id: '2', productName: 'Product B', quantity: 3, status: 'received', date: '2024-01-14' },
  ])

  return (
    <div className="portal">
      <Navbar userName={user?.name || ''} onLogout={logout} />
      
      <div className="portal-content">
        <div className="portal-header">
          <h1>Distributor Portal</h1>
          <p>Manage your inventory and orders</p>
        </div>

        <div className="portal-stats">
          <div className="stat-card">
            <h3>Total Inventory</h3>
            <p className="stat-value">{inventory.reduce((sum, item) => sum + item.quantity, 0)}</p>
            <p className="stat-label">units</p>
          </div>
          <div className="stat-card">
            <h3>Pending Orders</h3>
            <p className="stat-value">{orders.filter(o => o.status === 'pending').length}</p>
            <p className="stat-label">orders</p>
          </div>
          <div className="stat-card">
            <h3>Total Value</h3>
            <p className="stat-value">₹{inventory.reduce((sum, item) => sum + (item.quantity * item.price), 0)}</p>
            <p className="stat-label">inventory</p>
          </div>
        </div>

        <div className="tabs">
          <button 
            className={`tab-button ${activeTab === 'inventory' ? 'active' : ''}`}
            onClick={() => setActiveTab('inventory')}
          >
            Inventory
          </button>
          <button 
            className={`tab-button ${activeTab === 'orders' ? 'active' : ''}`}
            onClick={() => setActiveTab('orders')}
          >
            Orders from Company
          </button>
        </div>

        {activeTab === 'inventory' && (
          <div className="tab-content">
            <div className="section-header">
              <h2>Current Inventory</h2>
              <button className="btn-primary">+ Sell Product</button>
            </div>

            <div className="inventory-table">
              <table>
                <thead>
                  <tr>
                    <th>Product Name</th>
                    <th>Quantity</th>
                    <th>Price per Unit</th>
                    <th>Total Value</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {inventory.map(item => (
                    <tr key={item.id}>
                      <td>{item.productName}</td>
                      <td>{item.quantity}</td>
                      <td>₹{item.price}</td>
                      <td>₹{item.quantity * item.price}</td>
                      <td>
                        <button className="btn-small">Sell</button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {activeTab === 'orders' && (
          <div className="tab-content">
            <div className="section-header">
              <h2>Orders from Company</h2>
              <button className="btn-primary">+ Order Product</button>
            </div>

            <div className="orders-grid">
              {orders.map(order => (
                <div key={order.id} className="order-card">
                  <div className="order-header">
                    <h3>{order.productName}</h3>
                    <span className={`order-status ${order.status}`}>{order.status}</span>
                  </div>
                  <p className="order-detail">Quantity: <strong>{order.quantity}</strong></p>
                  <p className="order-detail">Date: <strong>{order.date}</strong></p>
                  {order.status === 'pending' && (
                    <button className="btn-primary btn-full">Receive Order</button>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
