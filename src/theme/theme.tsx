import { extendTheme, type ThemeConfig } from '@chakra-ui/react'

import "@fontsource/press-start-2p"

const colors = {
  primaryFontColor: '#fff',
  black: '#000',
  white: '#fff',
}

const fonts = {
  heading: `'Space Mono', sans-serif`,
  body: `'Space Mono', sans-serif`,
  logo: `'Press Start 2P', sans-serif`,
}

const config: ThemeConfig = {
  initialColorMode: 'dark',
  useSystemColorMode: false,
}

const styles = {
  global: () => ({
    body: {
      bg: '#000',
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
