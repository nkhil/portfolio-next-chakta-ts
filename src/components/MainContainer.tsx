import { Container } from '@chakra-ui/react'
import { ReactNode } from 'react'

export default function MainContainer(props: { children: ReactNode }) {
  return (
    <>
      <Container
        maxWidth={'1000px'}
        padding={0}
        border={{ base: 'none', md: '1px solid #fff' }}
        marginTop={{ base: '0', md: '20px' }}
        marginBottom={{ base: '0', md: '20px' }}
      >

        { props.children }

      </Container>
    </>
  )
}
