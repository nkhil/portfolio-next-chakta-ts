import { Container, SimpleGrid, Heading, Text } from '@chakra-ui/react'

import Project from './Project'
import type { Project as ProjectType } from '../data/projects'

export default function ProjectsSection({ projects }: { projects: Array<ProjectType> }) {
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
          base: '6',
          md: '6',
        }}
      >
        Projects
      </Heading>

      <Text
        textAlign={'center'}
        fontSize={{ base: 'md', md: 'lg' }}
        marginBottom={{ base: '10' }}
      >
        Here are some things I've made
      </Text>

      <SimpleGrid
        // spacing={3}
        templateColumns={{
          base: 'inherit',
          md: 'inherit',
          lg: 'repeat(auto-fill, 250px)',
        }}
        // autoFlow={'row'}
        justifyContent={'space-evenly'}
        templateRows={'auto'}
        gap={'40px'}
      >

        {projects.map(project => (
          <Project project={project} key={project.id} />
        ))}

      </SimpleGrid>


    </Container>
  )
}
