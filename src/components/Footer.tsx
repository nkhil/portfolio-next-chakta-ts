import { Container, Flex, Link, Text } from '@chakra-ui/react'

export default function Footer() {
  return (
    <>
      <Container
        marginTop={{
          base: '150px',
          md: '150px',
        }}
        maxWidth={'950px'}
        padding={0}
      >
        <Flex
          flexDirection={'row'}
          gap={6}
          justifyContent={'center'}
          marginY={15}
          paddingX={'10px'}
          paddingTop={'20px'}
          borderTop={'1px solid #fff'}
        >
          <Text lineHeight={'1.8'} textAlign={'center'}>The source code for this website can be found <Link href='https://github.com/nkhil/portfolio-next-chakta-ts' target={'_blank'} borderBottom={'1px solid #fff'} _hover={{ textDecoration: 'none', color: '#6FCF97' }}>here</Link> under an MIT license</Text>
        </Flex>
      </Container>
    </>
  )
}
