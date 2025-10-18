import { supabase } from '@/lib/supabaseClient'
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'

export default function Login() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const nav = useNavigate()

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault()
    setLoading(true); setError('')
    const { data, error } = await supabase.auth.signInWithPassword({ email, password })
    setLoading(false)
    if (error) { setError(error.message); return }
    nav('/')
  }

  return (
    <div className="max-w-sm mx-auto mt-24 card space-y-4">
      <h2 className="text-xl font-semibold">Entrar</h2>
      <form onSubmit={onSubmit} className="space-y-3">
        <input className="input w-full" placeholder="Email" value={email} onChange={e => setEmail(e.target.value)} />
        <input className="input w-full" placeholder="Senha" type="password" value={password} onChange={e => setPassword(e.target.value)} />
        {error && <p className="text-red-600 text-sm">{error}</p>}
        <button className="btn w-full" disabled={loading}>{loading ? '...' : 'Entrar'}</button>
      </form>
    </div>
  )
}
