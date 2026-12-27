// tailwind.config.js
/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
    './src/lib/**/*.{ts,tsx}',
  ],
  darkMode: 'class', // 'media' or 'class'
  theme: {
    extend: {
      colors: {
        // Customize your color palette here
        // These colors are inspired by VS Code's theme
        brand: {
          50: '#f0f4ff',
          100: '#dbe4ff',
          200: '#bcd0ff',
          300: '#8eb3ff',
          400: '#5a8eff',
          500: '#3b6ef8',
          600: '#2250ec',
          700: '#1a3dd3',
          800: '#1c34ac',
          900: '#1c3285',
        },
      },
      typography: (theme) => ({
        DEFAULT: {
          css: {
            h1: { fontWeight: '700' },
            h2: { fontWeight: '600' },
            h3: { fontWeight: '600' },
            code: {
              color: theme('colors.indigo.600'),
              backgroundColor: theme('colors.indigo.50'),
              padding: '0.25rem',
              borderRadius: '0.25rem',
              fontWeight: '400',
            },
            'code::before': {
              content: '""',
            },
            'code::after': {
              content: '""',
            },
            a: {
              color: theme('colors.indigo.600'),
              textDecoration: 'none',
              '&:hover': {
                textDecoration: 'underline',
              },
            },
            pre: {
              backgroundColor: theme('colors.gray.800'),
              color: theme('colors.gray.200'),
              borderRadius: theme('borderRadius.lg'),
            },
          },
        },
        // Used with dark:prose-invert. The other colors come from the plugin.
        invert: {
          css: {
            code: {
              color: theme('colors.indigo.400'),
              backgroundColor: theme('colors.gray.800'),
            },
            'pre code': {
              color: 'inherit',
              backgroundColor: 'transparent',
            },
            a: {
              color: theme('colors.indigo.400'),
            },
          },
        },
      }),
    },
    container: {
      padding: {
        DEFAULT: '1rem',
        sm: '2rem',
        lg: '4rem',
        xl: '5rem',
        '2xl': '6rem',
      },
    },
  },
  plugins: [
    require('@tailwindcss/typography'),
    require('@tailwindcss/forms'),
  ],
};