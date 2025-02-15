import { extendTheme, type ThemeConfig } from '@chakra-ui/react'

import "@fontsource/press-start-2p"
import "@fontsource/ibm-plex-mono"

const colors = {
  primaryFontColor: '#fff',
  black: '#1d1f23',
  white: '#fff',
}

const fonts = {
  heading: `'IBM Plex Mono', sans-serif`,
  body: `'IBM Plex Mono', sans-serif`,
  logo: `'Press Start 2P', sans-serif`,
}

const config: ThemeConfig = {
  initialColorMode: 'dark',
  useSystemColorMode: false,
}

const styles = {
  global: () => ({
    body: {
      bg: colors.black,
      color: '#fff',
    },
  })
}

export const theme = extendTheme({
  colors,
  fonts,
  styles,
  config,
  textStyles: {
    h2: {
      lineHeight: '1.5',
    },
  },
})
