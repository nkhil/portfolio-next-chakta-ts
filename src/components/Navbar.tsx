import { Stack, Flex, Heading, Text, Link } from '@chakra-ui/react'

export default function Navbar() {
  return (
    <>
      <Flex
        flexDirection={'column'}
        marginTop={{
          base: '3',
          md: '6',
        }}
        position={{
          base: 'sticky',
          md: 'inherit',
        }}
        top={0}
        right={0}
        left={0}
        zIndex={999}
        backgroundColor={'#000'}
        paddingY={'10px'}
        borderBottom={{
          base: '1px solid #2c2c2c',
          md: 'none',
        }}
      >
        <Flex
          flexDirection={'row'}
          alignItems={'center'}
          justifyContent={{
            base: 'center',
            md: 'flex-end',
          }}
        >
          <Link 
            href='/' 
            marginRight={'auto'}
            _hover={{ textDecoration: 'none' }}
            display={{
              base: 'none',
              md: 'inherit',
            }}
          >
            <Text
              fontFamily={'logo'}
              fontWeight={'medium'}
              fontSize={'3xl'}
              paddingLeft={'10'}
              marginRight={'auto'}
              display={{
                base: 'none',
                md: 'inherit',
              }}
            >
              N
            </Text>
          </Link>
          <Flex
            flexDirection={'row'}
            gap={8}
            paddingRight={{
              base: '0px',
              md: '20px',
            }}
          >
            <Link _hover={{ borderBottom: '1px solid #fff'}}>Home</Link>
            <Link _hover={{ borderBottom: '1px solid #fff'}}>Projects</Link>
            <Link _hover={{ borderBottom: '1px solid #fff'}}>Blog</Link>
            <Link _hover={{ borderBottom: '1px solid #fff'}}>Contact</Link>
          </Flex>
        </Flex>

      </Flex>
    </>
  )
}
