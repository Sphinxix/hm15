export default function Header({ user, onOpenRegister, onOpenLogin, onLogout }) {
  return (
    <div className="page-header">
      <h1>News Service</h1>

      <div className="actions">
        {user ? (
          <>
            <span>{user.email}</span>
            <button className="button secondary" onClick={onLogout}>
              Logout
            </button>
          </>
        ) : (
          <>
            <button className="button secondary" onClick={onOpenLogin}>
              Login
            </button>
            <button className="button" onClick={onOpenRegister}>
              Register
            </button>
          </>
        )}
      </div>
    </div>
  );
}