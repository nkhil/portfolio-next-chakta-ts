import {
  Container,
  Heading,
  Text,
  Link,
  List,
  ListItem,
  Center,
  Button,
} from '@chakra-ui/react'
import type { BlogPost } from '../data/blog'

export default function ArticlesSection({ blogPosts }: { blogPosts: Array<BlogPost> }) {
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
          >
            <Link
              href={p.path} 
              _hover={{ textDecoration: 'none', color: '#6FCF97' }}
            >
              {p.title}
            </Link>
          </ListItem>
        ))}
      </List>

      <Center marginTop={'10'}>
        <Button
          colorScheme='green'
          variant='outline'
          size='lg'
          _hover={{ bg: '#6FCF97', color: '#000', border: '1px solid #6FCF97' }}
        >
          See all blog posts
        </Button>
      </Center>

    </Container>
  )
}
