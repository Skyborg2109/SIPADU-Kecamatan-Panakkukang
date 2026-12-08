import { useCallback, useEffect, useState } from 'react'
import { isSupabaseConfigured, supabase } from './supabase'

export function useAuth() {
  const [loading, setLoading] = useState(true)
  const [isAdmin, setIsAdmin] = useState(false)

  const checkAdmin = useCallback(async (currentSession) => {
    if (!currentSession) {
      setIsAdmin(false)
      return
    }
    const { data } = await supabase
      .from('admins')
      .select('id')
      .eq('email', currentSession.user.email)
      .maybeSingle()
    setIsAdmin(Boolean(data))
  }, [])

  useEffect(() => {
    if (!isSupabaseConfigured) {
      setLoading(false)
      return
    }
    supabase.auth.getSession().then(async ({ data }) => {
      await checkAdmin(data.session)
      setLoading(false)
    })
    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, newSession) => {
      // Defer agar tidak deadlock saat Supabase sedang mengunci token.
      setTimeout(() => {
        checkAdmin(newSession).finally(() => setLoading(false))
      }, 0)
    })
    return () => subscription.unsubscribe()
  }, [checkAdmin])

  const login = useCallback(async (email, password) => {
    const { data, error } = await supabase.auth.signInWithPassword({ email, password })
    if (error) throw error
    const { data: adminRow } = await supabase
      .from('admins')
      .select('id')
      .eq('email', data.user.email)
      .maybeSingle()
    if (!adminRow) {
      await supabase.auth.signOut()
      throw new Error('Akun ini belum terdaftar sebagai admin SIPADU.')
    }
    return data.user
  }, [])

  const logout = useCallback(async () => {
    await supabase.auth.signOut()
    setIsAdmin(false)
  }, [])

  return { isAdmin, loading, login, logout }
}

export function useComplaints() {
  const [complaints, setComplaints] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  const reload = useCallback(async () => {
    setLoading(true)
    setError(null)
    const { data, error } = await supabase
      .from('complaints')
      .select('*')
      .order('submitted_at', { ascending: false })
    if (error) setError(error.message)
    setComplaints(data ?? [])
    setLoading(false)
  }, [])

  useEffect(() => {
    if (!isSupabaseConfigured) {
      setLoading(false)
      return
    }
    reload()
  }, [reload])

  const updateComplaint = useCallback(
    async (id, patch) => {
      const { error } = await supabase
        .from('complaints')
        .update({ ...patch, updated_at: new Date().toISOString() })
        .eq('id', id)
      if (error) throw error
      await reload()
    },
    [reload],
  )

  const deleteComplaint = useCallback(
    async (id) => {
      const { error } = await supabase.from('complaints').delete().eq('id', id)
      if (error) throw error
      await reload()
    },
    [reload],
  )

  return { complaints, loading, error, reload, updateComplaint, deleteComplaint }
}

export function useToast() {
  const [toast, setToast] = useState(null)

  const showToast = useCallback((message, type = 'success') => {
    setToast({ message, type, id: Date.now() })
  }, [])

  const clearToast = useCallback(() => setToast(null), [])

  useEffect(() => {
    if (!toast) return
    const timer = setTimeout(() => setToast(null), 3500)
    return () => clearTimeout(timer)
  }, [toast])

  return { toast, showToast, clearToast }
}
