import { Container, Center, Button, SimpleGrid, Heading, Text } from '@chakra-ui/react'

import Project from './Project'
import type { Project as ProjectType } from '../data/projects'
import { useRouter } from 'next/router'

export default function ProjectsSection({ projects }: { projects: Array<ProjectType> }) {
  const router = useRouter()
  return (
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
        Projects
      </Heading>

      <Text
        textAlign={'center'}
        fontSize={{ base: 'md', md: 'lg' }}
        marginBottom={{ base: '10' }}
      >
        { "Here are some things I've made" }
      </Text>

      <SimpleGrid
        templateColumns={{
          base: 'inherit',
          md: 'inherit',
          lg: 'repeat(auto-fill, 250px)',
        }}
        justifyContent={'space-evenly'}
        templateRows={'auto'}
        gap={'20px'}
      >

        {projects.map(project => (
          <Project project={project} key={project.id} />
        ))}

      </SimpleGrid>
      <Center marginTop={'10'}>
        <Button
          onClick={() => router.push('/projects')}
          colorScheme='green'
          variant='outline'
          size='lg'
          borderRadius={0}
          _hover={{ bg: '#6FCF97', color: '#000', border: '1px solid #6FCF97' }}
        >
          See all projects
        </Button>
      </Center>

    </Container>
  )
}
