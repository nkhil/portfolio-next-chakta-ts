import { Flex, Text, Container } from '@chakra-ui/react'
import NextLink from 'next/link'
import { theme } from '../theme/theme'

export enum NavItem {
  Home,
  Projects,
  Blog,
  Content
}

export default function Navbar({ activeItem }: { activeItem?: NavItem }) {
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
        backgroundColor={theme.styles.global().body.bg}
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
          <Container
            marginRight={'auto'}
            _hover={{ textDecoration: 'none' }}
            display={{
              base: 'none',
              md: 'inherit',
            }}
          >
            <NextLink href='/' passHref>
              <Text
                fontFamily={'logo'}
                fontWeight={'medium'}
                fontSize={'3xl'}
                marginRight={'auto'}
                display={{
                  base: 'none',
                  md: 'inherit',
                }}
              >
                {"N"}
              </Text>
            </NextLink>
          </Container>
          <Flex
            flexDirection={'row'}
            gap={8}
            paddingRight={{
              base: '0px',
              md: '50px',
            }}
          >
            <NextLink href='/' passHref>
              <Text
                borderBottom={activeItem === NavItem.Home ? '5px solid #6FCF97' : '5px solid transparent' }
                paddingBottom={'5px'}
                fontWeight={'bold'}
                _hover={{ borderBottom: '5px solid #6FCF97', color: '#6FCF97' }}
              >
                Home
              </Text>
            </NextLink>
            <NextLink href='/projects' passHref>
              <Text
                borderBottom={activeItem === NavItem.Projects ? '5px solid #6FCF97' : '5px solid transparent' }
                paddingBottom={'5px'}
                fontWeight={'bold'}
                _hover={{ borderBottom: '5px solid #6FCF97', color: '#6FCF97'}}
              >
                Projects
              </Text>
            </NextLink>

            <NextLink href='/blog' passHref>
              <Text
                borderBottom={activeItem === NavItem.Blog ? '5px solid #6FCF97' : '5px solid transparent' }
                paddingBottom={'5px'}
                fontWeight={'bold'}
                _hover={{ borderBottom: '5px solid #6FCF97', color: '#6FCF97'}}
              >
                Blog
              </Text>
            </NextLink>
          </Flex>
        </Flex>

      </Flex>
    </>
  )
}
