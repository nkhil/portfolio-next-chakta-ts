import { extendTheme, type ThemeConfig } from '@chakra-ui/react'

const colors = {
  primaryFontColor: '#fff',
  black: '#000',
  green: '#6FCF97',
  white: '#fff',
}

const fonts = {
  heading: `'Space Mono', sans-serif`,
  body: `'Space Mono', sans-serif`,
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
    }
  })
}

export const theme = extendTheme({
  colors,
  fonts,
  styles,
  config,
})
