import type { Block } from 'payload'

export const HeroBlock: Block = {
  slug: 'hero',
  interfaceName: 'HeroBlock',
  fields: [
    {
      name: 'title',
      type: 'text',
      required: true,
      admin: {
        hidden: true,
      },
    },
    {
      name: 'subtitle',
      type: 'textarea',
      required: true,
      admin: {
        hidden: true,
      },
    },
    {
      name: 'titleRich',
      type: 'richText',
      required: true,
    },
    {
      name: 'subtitleRich',
      type: 'richText',
      required: true,
    },
    {
      name: 'backgroundImage',
      type: 'upload',
      relationTo: 'media',
      required: false,
    },
    {
      name: 'overlay',
      type: 'group',
      fields: [
        {
          name: 'type',
          type: 'select',
          required: true,
          defaultValue: 'solid',
          options: [
            { label: 'None', value: 'none' },
            { label: 'Solid', value: 'solid' },
            { label: 'Gradient', value: 'gradient' },
          ],
        },
        {
          name: 'opacity',
          type: 'number',
          required: true,
          defaultValue: 0.6,
          min: 0,
          max: 1,
        },
        {
          name: 'color',
          type: 'text',
          defaultValue: '#000000',
          admin: {
            description: 'Hex color, e.g. #000000',
          },
        },
        {
          name: 'gradientFrom',
          type: 'text',
          defaultValue: '#000000',
          admin: {
            condition: (_, siblingData) => siblingData?.type === 'gradient',
            description: 'Hex color, e.g. #000000',
          },
        },
        {
          name: 'gradientTo',
          type: 'text',
          defaultValue: '#000000',
          admin: {
            condition: (_, siblingData) => siblingData?.type === 'gradient',
            description: 'Hex color, e.g. #000000',
          },
        },
        {
          name: 'gradientDirection',
          type: 'select',
          defaultValue: 'toBottom',
          options: [
            { label: 'Top → Bottom', value: 'toBottom' },
            { label: 'Bottom → Top', value: 'toTop' },
            { label: 'Left → Right', value: 'toRight' },
            { label: 'Right → Left', value: 'toLeft' },
          ],
          admin: {
            condition: (_, siblingData) => siblingData?.type === 'gradient',
          },
        },
      ],
    },
    {
      name: 'layout',
      type: 'group',
      fields: [
        {
          name: 'height',
          type: 'select',
          required: true,
          defaultValue: 'vh90',
          options: [
            { label: '90vh', value: 'vh90' },
            { label: '100vh', value: 'vh100' },
            { label: 'Custom', value: 'custom' },
          ],
        },
        {
          name: 'customHeightPx',
          type: 'number',
          min: 320,
          max: 1400,
          admin: {
            condition: (_, siblingData) => siblingData?.height === 'custom',
          },
        },
        {
          name: 'horizontalAlign',
          type: 'select',
          required: true,
          defaultValue: 'left',
          options: [
            { label: 'Left', value: 'left' },
            { label: 'Center', value: 'center' },
            { label: 'Right', value: 'right' },
          ],
        },
        {
          name: 'verticalAlign',
          type: 'select',
          required: true,
          defaultValue: 'center',
          options: [
            { label: 'Top', value: 'top' },
            { label: 'Center', value: 'center' },
            { label: 'Bottom', value: 'bottom' },
          ],
        },
      ],
    },
    {
      name: 'ctaButtons',
      type: 'array',
      minRows: 0,
      maxRows: 2,
      fields: [
        {
          name: 'label',
          type: 'text',
          required: true,
        },
        {
          name: 'url',
          type: 'text',
          required: true,
        },
        {
          name: 'variant',
          type: 'select',
          options: [
            { label: 'Primary', value: 'primary' },
            { label: 'Secondary', value: 'secondary' },
          ],
          defaultValue: 'primary',
        },
      ],
    },
  ],
}
