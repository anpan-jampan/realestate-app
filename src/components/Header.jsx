import { useNavigate } from 'react-router-dom'
import { useAuth } from '../contexts/AuthContext'

export default function Header() {
  const { user, signOut } = useAuth()
  const navigate = useNavigate()

  const handleSignOut = async () => {
    await signOut()
    navigate('/login')
  }

  return (
    <header className="header">
      <div className="header-inner">
        <h1 className="site-title">🏠 不動産管理アプリ</h1>
        {user && (
          <div className="header-right">
            <span className="user-email">{user.email}</span>
            <button onClick={handleSignOut} className="btn-logout">
              ログアウト
            </button>
          </div>
        )}
      </div>
    </header>
  )
}
