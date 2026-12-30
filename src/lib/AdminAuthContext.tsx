'use client'
import { createContext, useContext, useEffect, useState, ReactNode } from 'react'
import type { Session, User as SupabaseUser } from '@supabase/supabase-js'
import { supabase, getSession, onAuthStateChange, signOut } from './supabase'

import { AdminRole } from './adminRoles'

type User = {
  id: string
  email: string
  name?: string
  avatar_url?: string
  role?: AdminRole
}

type AdminAuthContextType = {
  user: User | null
  loading: boolean
  logout: () => Promise<void>
}

const AdminAuthContext = createContext<AdminAuthContextType>({
  user: null,
  loading: true,
  logout: async () => {},
})

export function AdminAuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    let cancelled = false
    let loadedUserId: string | null = null

    const fetchUserRole = async (u: SupabaseUser) => {
      const email = (u.email || '').toLowerCase()
      if (!email) return undefined
      const { data, error } = await supabase
        .from('admin_users')
        .select('role')
        .eq('email', email)
        .maybeSingle()
      if (error && process.env.NODE_ENV !== 'production') {
        console.error('Error fetching user role:', error.message)
      }
      return data?.role as AdminRole | undefined
    }

    const buildUser = (u: SupabaseUser, role: AdminRole | undefined): User => ({
      id: u.id,
      email: u.email || '',
      name: u.user_metadata?.full_name || u.user_metadata?.name || u.email?.split('@')[0],
      avatar_url: u.user_metadata?.avatar_url,
      role,
    })

    // Check existing session
    getSession()
      .then(async ({ data }) => {
        if (cancelled) return
        if (data.session?.user) {
          const role = await fetchUserRole(data.session.user)
          if (cancelled) return
          loadedUserId = data.session.user.id
          setUser(buildUser(data.session.user, role))
        }
        setLoading(false)
      })
      .catch(() => {
        if (!cancelled) setLoading(false)
      })

    // Listen for auth changes
    const loadSession = async (event: string, session: Session | null) => {
      if (cancelled) return
      if (!session?.user) {
        loadedUserId = null
        setUser(null)
        setLoading(false)
        return
      }
      // Supabase re-sends SIGNED_IN / TOKEN_REFRESHED whenever the tab regains
      // focus. Going back to `loading` for the same person unmounts the whole
      // admin UI and throws away any half-filled form.
      const samePerson = loadedUserId === session.user.id
      if (samePerson && event !== 'USER_UPDATED') return
      if (!samePerson) setLoading(true)
      const role = await fetchUserRole(session.user)
      if (cancelled) return
      loadedUserId = session.user.id
      setUser(buildUser(session.user, role))
      setLoading(false)
    }

    // Deferred: Supabase holds its auth lock while it runs this callback, so
    // querying from inside it can deadlock.
    const { data: { subscription } } = onAuthStateChange((event, session) => {
      setTimeout(() => loadSession(event, session), 0)
    })

    return () => {
      cancelled = true
      subscription.unsubscribe()
    }
  }, [])

  const logout = async () => {
    await signOut()
    setUser(null)
  }

  return (
    <AdminAuthContext.Provider value={{ user, loading, logout }}>
      {children}
    </AdminAuthContext.Provider>
  )
}

export function useAdminAuth() {
  return useContext(AdminAuthContext)
}
