import { Container, Center, Flex, Link, Button, SimpleGrid, Heading, Text, Stack } from '@chakra-ui/react'
import NextLink from 'next/link'

export default function Links() {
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
        <Heading
          textAlign={'center'}
          marginBottom={{
            base: '1',
            md: '2',
          }}
        >
          External links
        </Heading>

        <Text
          textAlign={'center'}
          fontSize={{ base: 'md', md: 'lg' }}
          marginBottom={{ base: '10' }}
        >
          { "You can find me elsewhere online" }
        </Text>
        <Flex
          flexDirection={{
            base: 'column',
            md: 'row',
          }}
          gap={6}
          justifyContent={'center'}
          alignItems={'center'}
          marginTop={6}
          marginBottom={'100px'}
        >
          <a href="https://github.com/nkhil" target={'_blank'}>
            <Button
              colorScheme='green'
              variant='outline'
              size='lg'
              borderRadius={0}
              _hover={{ bg: '#6FCF97', color: '#000', border: '1px solid #6FCF97' }}
            >
              Github
            </Button>
          </a>
          <a href='https://www.linkedin.com/in/nikhilvijayan/' target={'_blank'}>
            <Button
              colorScheme='green'
              variant='outline'
              size='lg'
              borderRadius={0}
              _hover={{ bg: '#6FCF97', color: '#000', border: '1px solid #6FCF97' }}
            >
              LinkedIN
            </Button>
          </a>
          <a href='https://nkhilv.medium.com/' target={'_blank'}>
            <Button
              colorScheme='green'
              variant='outline'
              size='lg'
              borderRadius={0}
              _hover={{ bg: '#6FCF97', color: '#000', border: '1px solid #6FCF97' }}
            >
              Medium
            </Button>
          </a>
        </Flex>
      </Container>
    </>
  )
}
