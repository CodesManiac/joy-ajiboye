import '../styles/globals.css'
import { MotionConfig } from 'framer-motion'
import type { AppProps } from 'next/app'

function MyApp({ Component, pageProps }: AppProps) {
  return (
    <MotionConfig reducedMotion='user'>
      <Component {...pageProps} />
    </MotionConfig>
  )
}

export default MyApp
