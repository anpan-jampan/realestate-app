import { Navigate } from 'react-router-dom'
import { useAuth } from '../contexts/AuthContext'

// 未ログインユーザーをログイン画面にリダイレクトするガード
export default function PrivateRoute({ children }) {
  const { user, loading } = useAuth()

  // セッション確認が完了するまで何も表示しない
  if (loading) return null

  return user ? children : <Navigate to="/login" replace />
}
