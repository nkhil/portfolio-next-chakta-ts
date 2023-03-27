import { Container, Flex, Heading, Text } from '@chakra-ui/react'

export default function Hero() {
  return (
    <>
      <Flex flexDirection={'column'} marginTop={{ base: '100px', md: '200px' }}>

        <Heading
          size={{ base: 'xl', md: '2xl' }}
          textAlign={'center'}
          marginBottom={{ base: '2', md: '3' }}
        >
          { "Hi, I'm Nikhil" }
        </Heading>

        <Container maxWidth={{ base: '500px', md: '600px' }}>
          <Text textAlign={'center'} fontSize={{ base: 'md', md: 'xl' }}>
            { "I'm a software engineer who likes making things." }
          </Text>
        </Container>

      </Flex>
    </>
  )
}
