import { Container } from '@chakra-ui/react'
import { ReactNode } from 'react'

export default function MainContainer(props: { children: ReactNode }) {
  return (
    <>
      <Container
        maxWidth={'950px'}
        padding={0}
      >

        { props.children }

      </Container>
    </>
  )
}
