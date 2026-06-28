import { useState } from 'react'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import Admin from '@/pages/Admin'
import Login from '@/pages/Login'

const queryClient = new QueryClient()

export default function App() {
  const [authed, setAuthed] = useState(() => localStorage.getItem('magnum_admin_auth') === '1')

  return (
    <QueryClientProvider client={queryClient}>
      {authed ? <Admin onLogout={() => { localStorage.removeItem('magnum_admin_auth'); setAuthed(false) }} /> : <Login onLogin={() => setAuthed(true)} />}
    </QueryClientProvider>
  )
}
