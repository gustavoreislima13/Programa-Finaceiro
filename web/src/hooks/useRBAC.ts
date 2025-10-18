import { useAuth } from './useAuth'
export function useRBAC() {
  const { user } = useAuth()
  const role = user?.role ?? 'operator'
  return {
    role,
    canDelete: ['admin','manager'].includes(role),
    isAdmin: role === 'admin'
  }
}
