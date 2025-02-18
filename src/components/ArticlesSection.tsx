import {
  Container,
  Heading,
  Text,
  List,
  ListItem,
  Center,
  Button,
} from '@chakra-ui/react'
import NextLink from 'next/link'
import type { BlogPost } from '../data/blog'
import { useRouter } from 'next/router'

export default function ArticlesSection({ blogPosts }: { blogPosts: Array<BlogPost> }) {
  const router = useRouter()
  return (
    <Container
      marginTop={{
        base: '100px',
        md: '100px',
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
        Blog
      </Heading>

      <Text
        textAlign={'center'}
        fontSize={{ base: 'md', md: 'lg' }}
        marginBottom={{ base: '10' }}
      >
        { "Here are some things I've written" }
      </Text>

      <List
        spacing={3}
        padding={'20px'}
      >
        {blogPosts.map(p => (
          <ListItem
            fontSize={{
              base: 'xs',
              md: 'lg',
            }}
            paddingBottom={'15px'}
            borderBottom={'1px solid #fff'}
            listStyleType='none'
            key={p.id}
            _hover={{ textDecoration: 'none', color: '#6FCF97' }}
          >
            <NextLink
              href={p.path}
            >
              {p.title}
            </NextLink>
          </ListItem>
        ))}
      </List>

      <Center marginTop={'10'}>
        <Button
          onClick={() => router.push('/blog')}
          colorScheme='green'
          variant='outline'
          size='lg'
          borderRadius={0}
          _hover={{ bg: '#6FCF97', color: '#000', border: '1px solid #6FCF97' }}
        >
          See all blog posts
        </Button>
      </Center>

    </Container>
  )
}
