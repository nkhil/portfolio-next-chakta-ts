import type { AppProps } from 'next/app'
import { ChakraProvider } from '@chakra-ui/react'
import { theme } from '../theme/theme'
import localFont from 'next/font/local'

import "@fontsource/press-start-2p"

const jetbrainsMono = localFont({
  src: [
    {
      path: '../../public/fonts/jetbrains/JetBrainsMono-Regular.ttf',
      weight: '400',
      style: 'normal',
    },
    {
      path: '../../public/fonts/jetbrains/JetBrainsMono-Bold.ttf',
      weight: '700',
      style: 'normal',
    },
    {
      path: '../../public/fonts/jetbrains/JetBrainsMono-ExtraBold.ttf',
      weight: '800',
      style: 'normal',
    },
  ],
})

export default function App({ Component, pageProps }: AppProps) {
  return (
    <div className={jetbrainsMono.className}>
      <ChakraProvider theme={theme}>
        <Component {...pageProps} />
      </ChakraProvider>
    </div>
  )
}
