import {ImageIcon} from 'lucide-react'
import {lazy, Suspense} from 'react'
import {defineField, ObjectDefinition, PreviewConfig} from 'sanity'

import {
  // createFieldConfig,
  createSchema,
} from '../lib/utils/createSchema'
import {SiteLogoBlockConfig} from './types'

// The input imports from Studio's internals `/lazy` entry, which must stay out of the initial load.
const LogoReferenceInput = lazy(() => import('./input'))

export const schema = (options: SiteLogoBlockConfig): ObjectDefinition => {
  const blockTitle = 'Site Logo'
  const preview: PreviewConfig = {
    select: {
      title: 'title',
    },
    prepare({title}) {
      return {
        title: title || blockTitle,
        subtitle: title ? `${blockTitle} Block` : undefined,
        media: <ImageIcon size="1em" />,
      }
    },
  }

  return createSchema({
    name: 'siteLogoBlock',
    title: 'Site Logo',
    icon: () => <ImageIcon size="1em" />,
    fields: [
      // make sure the block is not empty so that it is actually saved to the array in which it is added
      defineField({
        name: 'show',
        type: 'boolean',
        initialValue: true,
        hidden: true,
      }),
      defineField({
        name: 'logo',
        title: ' ',
        type: 'image',
        components: {
          input: (props) => (
            <Suspense fallback={null}>
              <LogoReferenceInput {...props} query={options?.query} params={options?.params} />
            </Suspense>
          ),
        },
        // ...createFieldConfig(options)
      }),
      ...(options?.customFields ?? []),
    ],
    options: options
      ? {
          preview,
          ...options,
        }
      : {},
  })
}
