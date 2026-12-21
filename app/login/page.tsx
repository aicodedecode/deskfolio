import { loginAction } from "./actions";

export default function LoginPage({ searchParams }: { searchParams?: { error?: string } }) {
  return (
    <div className="login-wrap">
      <div className="panel login-card">
        <div className="brand">
          <span className="dot" />
          Deskfolio
        </div>
        <p className="muted small">Lightweight help desk for small teams. Sign in to the admin inbox.</p>
        <form action={loginAction}>
          <label htmlFor="password">Admin password</label>
          <input id="password" name="password" type="password" placeholder="********" required autoFocus />
          <button className="btn block mt16" type="submit">Sign in</button>
        </form>
        {searchParams?.error ? <p className="err mt12">Wrong password. Try again.</p> : null}
        <p className="muted small hint">
          Demo password: <code>deskfolio</code> — set <code>ADMIN_PASSWORD</code> in .env to change it.
        </p>
      </div>
    </div>
  );
}
