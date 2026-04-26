import type { CollectionConfig, Access, FieldAccess } from 'payload'

type UserWithRoles = { id: string; roles?: ('owner' | 'admin' | 'editor')[] }

/** Owner cannot be deleted by anyone except themselves (system-level protection) */
const canDeleteUser: Access = async ({ req, id }) => {
  const user = req.user as UserWithRoles | null
  if (!user) return false

  // Owners can delete non-owner users; nobody can delete an owner
  if (!id) return false
  const target = await req.payload.findByID({ collection: 'users', id: id as number | string, depth: 0 })
  const targetRoles = (target as any as UserWithRoles).roles ?? []

  if (targetRoles.includes('owner')) return false
  return user.roles?.includes('owner') || user.roles?.includes('admin') || false
}

const canUpdateUser: Access = async ({ req, id }) => {
  const user = req.user as UserWithRoles | null
  if (!user) return false
  // Always allow users to update themselves
  if (String(id) === String(user.id)) return true
  // Only owner/admin can update others
  return user.roles?.includes('owner') || user.roles?.includes('admin') || false
}

const canReadUsers: Access = ({ req }) => {
  const user = req.user as UserWithRoles | null
  if (!user) return false
  if (user.roles?.includes('owner') || user.roles?.includes('admin')) return true
  // Editors can only see themselves
  return { id: { equals: user.id } }
}

const canUpdateRoles: FieldAccess = ({ req }) => {
  const user = req.user as UserWithRoles | null
  return user?.roles?.includes('owner') || user?.roles?.includes('admin') || false
}

export const Users: CollectionConfig = {
  slug: 'users',
  auth: true,
  admin: {
    useAsTitle: 'email',
    defaultColumns: ['email', 'roles', 'createdAt'],
  },
  access: {
    read: canReadUsers,
    create: ({ req }) => {
      const user = req.user as UserWithRoles | null
      return user?.roles?.includes('owner') || user?.roles?.includes('admin') || false
    },
    update: canUpdateUser,
    delete: canDeleteUser,
  },
  fields: [
    {
      name: 'roles',
      type: 'select',
      hasMany: true,
      options: [
        { label: 'Owner', value: 'owner' },
        { label: 'Admin', value: 'admin' },
        { label: 'Editor', value: 'editor' },
      ],
      defaultValue: ['editor'],
      required: true,
      /** Roles are included in JWT so access checks are instant (no DB hit) */
      saveToJWT: true,
      access: {
        update: canUpdateRoles,
      },
    },
  ],
}
