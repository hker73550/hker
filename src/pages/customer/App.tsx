import { useState } from 'react'
import { useAuth } from '../../context/AuthContext'
import Navbar from '../../components/Navbar'
import './App.css'

interface Product {
  id: string
  name: string
  price: number
  distributor: string
  stock: number
}

interface CartItem {
  productId: string
  name: string
  price: number
  quantity: number
}

export default function CustomerApp() {
  const { user, logout } = useAuth()
  const [products] = useState<Product[]>([
    { id: '1', name: 'Product A', price: 100, distributor: 'Dist A', stock: 20 },
    { id: '2', name: 'Product B', price: 150, distributor: 'Dist A', stock: 15 },
    { id: '3', name: 'Product C', price: 200, distributor: 'Dist B', stock: 10 },
    { id: '4', name: 'Product D', price: 120, distributor: 'Dist B', stock: 25 },
  ])

  const [cart, setCart] = useState<CartItem[]>([])
  const [activeTab, setActiveTab] = useState<'products' | 'cart'>('products')

  const addToCart = (product: Product) => {
    const existingItem = cart.find(item => item.productId === product.id)
    if (existingItem) {
      setCart(cart.map(item =>
        item.productId === product.id
          ? { ...item, quantity: item.quantity + 1 }
          : item
      ))
    } else {
      setCart([...cart, {
        productId: product.id,
        name: product.name,
        price: product.price,
        quantity: 1
      }])
    }
  }

  const removeFromCart = (productId: string) => {
    setCart(cart.filter(item => item.productId !== productId))
  }

  const updateQuantity = (productId: string, quantity: number) => {
    if (quantity <= 0) {
      removeFromCart(productId)
    } else {
      setCart(cart.map(item =>
        item.productId === productId
          ? { ...item, quantity }
          : item
      ))
    }
  }

  const cartTotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0)

  return (
    <div className="customer-app">
      <Navbar userName={user?.name || ''} onLogout={logout} />
      
      <div className="customer-content">
        <div className="customer-header">
          <h1>Welcome, {user?.name}!</h1>
          <p>Browse and purchase products from our distributors</p>
        </div>

        <div className="tabs">
          <button 
            className={`tab-button ${activeTab === 'products' ? 'active' : ''}`}
            onClick={() => setActiveTab('products')}
          >
            Products
          </button>
          <button 
            className={`tab-button ${activeTab === 'cart' ? 'active' : ''}`}
            onClick={() => setActiveTab('cart')}
          >
            Cart ({cart.length})
          </button>
        </div>

        {activeTab === 'products' && (
          <div className="tab-content">
            <h2>Available Products</h2>
            <div className="products-grid">
              {products.map(product => (
                <div key={product.id} className="product-item">
                  <div className="product-info">
                    <h3>{product.name}</h3>
                    <p className="distributor">{product.distributor}</p>
                  </div>
                  <div className="product-footer">
                    <p className="product-price">₹{product.price}</p>
                    <p className="stock-info">Stock: {product.stock}</p>
                    <button 
                      className="btn-add-cart"
                      onClick={() => addToCart(product)}
                      disabled={product.stock === 0}
                    >
                      Add to Cart
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'cart' && (
          <div className="tab-content">
            <h2>Shopping Cart</h2>
            {cart.length === 0 ? (
              <div className="empty-cart">
                <p>Your cart is empty</p>
              </div>
            ) : (
              <div className="cart-container">
                <div className="cart-items">
                  {cart.map(item => (
                    <div key={item.productId} className="cart-item">
                      <div className="item-info">
                        <h3>{item.name}</h3>
                        <p className="item-price">₹{item.price} each</p>
                      </div>
                      <div className="item-quantity">
                        <button onClick={() => updateQuantity(item.productId, item.quantity - 1)}>−</button>
                        <input 
                          type="number" 
                          value={item.quantity} 
                          onChange={(e) => updateQuantity(item.productId, parseInt(e.target.value) || 0)}
                        />
                        <button onClick={() => updateQuantity(item.productId, item.quantity + 1)}>+</button>
                      </div>
                      <div className="item-total">
                        <p>₹{item.price * item.quantity}</p>
                      </div>
                      <button 
                        className="btn-remove"
                        onClick={() => removeFromCart(item.productId)}
                      >
                        Remove
                      </button>
                    </div>
                  ))}
                </div>

                <div className="cart-summary">
                  <h3>Order Summary</h3>
                  <div className="summary-row">
                    <span>Subtotal:</span>
                    <span>₹{cartTotal}</span>
                  </div>
                  <div className="summary-row">
                    <span>Tax (0%):</span>
                    <span>₹0</span>
                  </div>
                  <div className="summary-row total">
                    <span>Total:</span>
                    <span>₹{cartTotal}</span>
                  </div>
                  <button className="btn-checkout">Proceed to Checkout</button>
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  )
}
