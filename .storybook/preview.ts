import type { Preview } from '@storybook/nextjs-vite'
import '../src/app/globals.css'
import '../src/styles/tokens.css'

const preview: Preview = {
  parameters: {
    controls: {
      matchers: {
        color: /(background|color)$/i,
        date: /Date$/i,
      },
    },
    backgrounds: {
      default: 'cream',
      values: [
        { name: 'cream', value: '#F5F0E8' },
        { name: 'white', value: '#FFFFFF' },
        { name: 'dark', value: '#1C1C1C' },
      ],
    },
    a11y: { test: 'todo' },
  },
}

export default preview