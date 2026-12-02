import { Route, Routes, Navigate } from 'react-router-dom'
import { Add_member, Home, Login, Register, Update_member } from './index'
import Layout from './components/ui/Layout'
import ProtectedRoute from './components/ui/ProtectedRoute'
import { useAuth } from './context/AuthContext'

const App = () => {
  const { isAuthenticated } = useAuth()

  return (
    <Layout>
      <Routes>
        <Route path='/login' element={isAuthenticated ? <Navigate to='/' replace /> : <Login />} />
        <Route path='/register' element={isAuthenticated ? <Navigate to='/' replace /> : <Register />} />

        <Route path='/' element={<ProtectedRoute><Home /></ProtectedRoute>} />
        <Route path='/Add_member' element={<ProtectedRoute><Add_member /></ProtectedRoute>} />
        <Route path='/Update_member/:id' element={<ProtectedRoute><Update_member /></ProtectedRoute>} />

        <Route path='*' element={<Navigate to='/' replace />} />
      </Routes>
    </Layout>
  )
}

export default App