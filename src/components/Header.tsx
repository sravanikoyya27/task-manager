import './Header.css'

interface HeaderProps {
  email?: string
  onSignOut: () => void
}

function Header({ email, onSignOut }: HeaderProps) {
  return (
    <header className="app-header">
      <h1>Task Manager</h1>
      <div className="app-header__user">
        {email && <span className="app-header__email">{email}</span>}
        <button type="button" className="app-header__signout" onClick={onSignOut}>
          Sign out
        </button>
      </div>
    </header>
  )
}

export default Header
