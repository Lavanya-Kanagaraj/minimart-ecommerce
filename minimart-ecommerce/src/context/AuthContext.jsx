import { createContext, useContext, useEffect, useState } from 'react'

const AuthContext = createContext(null)
const USER_KEY = 'minimart_user_v1'
const ORDERS_KEY = 'minimart_orders_v1'

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    try {
      const saved = localStorage.getItem(USER_KEY)
      return saved ? JSON.parse(saved) : null
    } catch {
      return null
    }
  })

  const [orders, setOrders] = useState(() => {
    try {
      const saved = localStorage.getItem(ORDERS_KEY)
      return saved ? JSON.parse(saved) : []
    } catch {
      return []
    }
  })

  useEffect(() => {
    try {
      if (user) {
        localStorage.setItem(USER_KEY, JSON.stringify(user))
      } else {
        localStorage.removeItem(USER_KEY)
      }
    } catch {
      // ignore storage errors
    }
  }, [user])

  useEffect(() => {
    try {
      localStorage.setItem(ORDERS_KEY, JSON.stringify(orders))
    } catch {
      // ignore storage errors
    }
  }, [orders])

  function login({ name, email, role = 'customer' }) {
    setUser({
      name: name.trim(),
      email: email.trim().toLowerCase(),
      role,
    })
  }

  function logout() {
    setUser(null)
  }

  function placeOrder({ customer, items, total }) {
    const newOrder = {
      id: `MM-${Math.floor(100000 + Math.random() * 900000)}`,
      status: 'Pending',
      createdAt: new Date().toISOString(),
      userEmail: user?.email || customer.email.toLowerCase(),
      customer,
      items,
      total,
    }
    setOrders((prev) => [newOrder, ...prev])
    return newOrder
  }

  function updateOrderStatus(orderId, status) {
    setOrders((prev) =>
      prev.map((order) =>
        order.id === orderId ? { ...order, status } : order
      )
    )
  }

  return (
    <AuthContext.Provider
      value={{
        user,
        orders,
        login,
        logout,
        placeOrder,
        updateOrderStatus,
      }}
    >
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const ctx = useContext(AuthContext)
  if (!ctx) {
    throw new Error('useAuth must be used within an AuthProvider')
  }
  return ctx
}
