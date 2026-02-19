import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: 'var(--primary)',
        'primary-hover': 'var(--primary-hover)',
        secondary: 'var(--secondary)',
        'secondary-hover': 'var(--secondary-hover)',
        background: 'var(--background)',
        'background-dark': 'var(--background-dark)',
        surface: 'var(--surface)',
        'surface-dark': 'var(--surface-dark)',
        foreground: 'var(--foreground)',
        'foreground-dark': 'var(--foreground-dark)',
        muted: 'var(--muted)',
        'muted-dark': 'var(--muted-dark)',
        success: 'var(--success)',
        warning: 'var(--warning)',
        error: 'var(--error)',
        border: 'var(--border)',
        'border-dark': 'var(--border-dark)',
        'google-blue': 'var(--google-blue)',
        'google-green': 'var(--google-green)',
        'google-yellow': 'var(--google-yellow)',
        'google-red': 'var(--google-red)'
      }
    }
  },
  plugins: [],
  darkMode: 'media'
};

export default config;
