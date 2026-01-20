import './Login.css';

export default function Login({ onSubmit }) {
  return (
    <section className="login-page">
      <div className="login-card">
        <form onSubmit={onSubmit} className="login-form">
          <h2>Login</h2>

          <div className="login-control">
            <label htmlFor="email">Email</label>
            <input id="email" name="email" type="email" required />
          </div>

          <div className="login-control">
            <label htmlFor="password">Password</label>
            <input id="password" name="password" type="password" required />
          </div>

          <div className="login-actions">
            <button type="submit" className="button">
              Login
            </button>
          </div>
        </form>
      </div>
    </section>
  );
}
