import { useState } from 'react'

interface LoginProps {
  onLogin: () => void
}

export default function Login({ onLogin }: LoginProps) {
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (username === 'admin' && password === 'password') {
      localStorage.setItem('magnum_admin_auth', '1')
      onLogin()
    } else {
      setError(true)
    }
  }

  return (
    <div className="min-h-screen bg-bg flex items-center justify-center p-4">
      <div className="w-full max-w-sm">
        <div className="text-center mb-8">
          <h1 className="text-2xl font-display font-bold text-text-primary">Magnum Admin</h1>
          <p className="text-sm text-text-muted mt-1">Sign in to continue</p>
        </div>

        <div className="bg-surface border border-border rounded-xl p-6">
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm text-text-secondary mb-1">Username</label>
              <input
                type="text"
                value={username}
                onChange={(e) => { setUsername(e.target.value); setError(false) }}
                className="w-full bg-bg border border-border rounded-lg p-2.5 text-text-primary focus:outline-none focus:border-primary"
                autoComplete="username"
              />
            </div>
            <div>
              <label className="block text-sm text-text-secondary mb-1">Password</label>
              <input
                type="password"
                value={password}
                onChange={(e) => { setPassword(e.target.value); setError(false) }}
                className="w-full bg-bg border border-border rounded-lg p-2.5 text-text-primary focus:outline-none focus:border-primary"
                autoComplete="current-password"
              />
            </div>
            {error && (
              <p className="text-sm text-red-500">Invalid username or password.</p>
            )}
            <button
              type="submit"
              className="w-full bg-primary text-white py-2.5 rounded-lg font-semibold hover:bg-primary-hover transition-colors mt-2"
            >
              Sign In
            </button>
          </form>
        </div>
      </div>
    </div>
  )
}
