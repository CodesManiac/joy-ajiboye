/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx}',
    './components/**/*.{js,ts,jsx,tsx}',
    './app/**/*.{js,ts,jsx,tsx}',
  ],
  theme: {
    colors: {
      primary: '#060d20',
      secondary: '#2C394B',
      purple: '#8E05C2',
      'purple-light': '#C49AF0',
      dark: '#1b1b1b',
      white: '#ffffff',
      offWhite: '#ccdef6',
      red: '#ff0000',
      transparent: 'transparent',
    },
    fontFamily: {
      Montserrat: ['Montserrat', 'sans-serif'],
      MarkPro: ['Mark Pro', 'sans-serif'],
    },
    extend: {
      backgroundImage: {
        'main-background': 'linear-gradient(180deg, #082032 0%, #1b1b1b 100%)',
        'profile-background': 'radial-gradient(circle at 0% 0%, #000000, #6a68f6, #92adc8)',
        'gradient-to-b':
          'linear-gradient(to bottom,rgba(20,20,20,0) 0,rgba(20,20,20,.15) 15%,rgba(20,20,20,.35) 29%,rgba(20,20,20,.58) 44%,#141414 68%,#141414 100%);',
      },
    },
  },
  plugins: [require('tailwind-scrollbar-hide'), require('tailwind-scrollbar')],
};
