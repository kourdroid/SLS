import type { Access } from 'payload'

/** Roles stored in JWT for fast lookups */
type UserWithRoles = { roles?: ('owner' | 'admin' | 'editor')[] }

const getUser = (req: Parameters<Access>[0]['req']): UserWithRoles | null =>
  (req.user as UserWithRoles) ?? null

export const isOwner: Access = ({ req }) => {
  const user = getUser(req)
  return user?.roles?.includes('owner') ?? false
}

export const isAdmin: Access = ({ req }) => {
  const user = getUser(req)
  return user?.roles?.includes('admin') ?? false
}

export const isEditor: Access = ({ req }) => {
  const user = getUser(req)
  return user?.roles?.includes('editor') ?? false
}

export const isOwnerOrAdmin: Access = ({ req }) => {
  const user = getUser(req)
  return (
    user?.roles?.includes('owner') ||
    user?.roles?.includes('admin') ||
    false
  )
}

export const isAuthenticated: Access = ({ req }) => {
  return Boolean(req.user)
}

export const anyone: Access = () => true
