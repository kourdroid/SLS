import type { CollectionConfig } from 'payload'

export const Users: CollectionConfig = {
  slug: 'users',
  auth: true,
  admin: {
    useAsTitle: 'email',
  },
  access: {
    read: ({ req: { user } }) => {
      if (!user) return false
      if (user.roles?.includes('owner') || user.roles?.includes('admin')) return true
      return { id: { equals: user.id } }
    },
    create: ({ req: { user } }) => {
      if (!user) return false
      return user.roles?.includes('owner') || user.roles?.includes('admin')
    },
    update: ({ req: { user }, id }) => {
      if (!user) return false
      if (user.roles?.includes('owner')) return true
      if (user.roles?.includes('admin')) {
        // Admin cannot modify an owner.
        // Returning true here and relying on a hook is safer, but we can also use query logic if needed.
        // For Payload, access queries can handle basic logic but not "check if doc being updated has role owner".
        // Let's use a beforeOperation/beforeChange hook to strictly enforce "Admin cannot modify owner".
        return true
      }
      return user.id === id
    },
    delete: ({ req: { user } }) => {
      if (!user) return false
      if (user.roles?.includes('owner')) return true
      if (user.roles?.includes('admin')) return true // Deletion restriction enforced in hook
      return false
    },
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
      saveToJWT: true,
      access: {
        update: ({ req: { user } }) => {
          if (!user) return false
          // Only owners and admins can assign roles
          return user.roles?.includes('owner') || user.roles?.includes('admin')
        },
      },
    },
  ],
  hooks: {
    beforeValidate: [
      ({ data, operation }) => {
        if (!data) return data
        if (operation === 'create') {
          const roles = data.roles
          if (!Array.isArray(roles) || roles.length === 0) {
            data.roles = ['editor']
          }
        }
        if (operation === 'update' && 'roles' in data) {
          const roles = data.roles
          if (Array.isArray(roles) && roles.length === 0) {
            throw new Error('At least one role is required.')
          }
        }
        return data
      },
    ],
    beforeDelete: [
      async ({ req, id }) => {
        const docToDelete = await req.payload.findByID({
          collection: 'users',
          id: id as string,
          req,
        })
        if (docToDelete?.roles?.includes('owner')) {
          throw new Error('Owner accounts cannot be deleted.')
        }
        if (
          docToDelete?.roles?.includes('admin') &&
          !req.user?.roles?.includes('owner') &&
          req.user?.id !== id
        ) {
          throw new Error('Admins can only be deleted by Owners.')
        }
      },
    ],
    beforeChange: [
      async ({ req, data, operation, originalDoc }) => {
        if (operation === 'update') {
          // If the original doc is an owner, only an owner can modify it or its roles.
          if (originalDoc?.roles?.includes('owner')) {
            if (!req.user?.roles?.includes('owner')) {
              throw new Error('Owner accounts can only be modified by Owners.')
            }
            // Ensure owner cannot demote themselves easily, or at least keep owner role
            if (data.roles && !data.roles.includes('owner')) {
              throw new Error('Owner cannot remove their own Owner role.')
            }
          }
          // Admins can't modify admins too much? Admin can manage editors.
          if (originalDoc?.roles?.includes('admin') && !originalDoc?.roles?.includes('owner')) {
            if (!req.user?.roles?.includes('owner') && req.user?.id !== originalDoc.id) {
              throw new Error('Admins can only be modified by Owners or themselves.')
            }
          }
        }
        return data
      },
    ],
  },
}
