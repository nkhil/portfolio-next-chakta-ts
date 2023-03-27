import {
  Flex,
  Heading,
  Text,
  Card,
  Stack,
  Button,
} from '@chakra-ui/react'

import type { Project } from '../data/projects'

export default function Project(
  { project }:{ project: Project }) {
  return (
    <Card
      width={'300px'}
      minHeight={'200px'}
      backgroundColor={'#19191B'}
      borderRadius={5}
      border={'1px solid #2c2c2c'} 
      color={'#fff'}
      paddingY={'15px'}
      position={'relative'}
    >
      <Stack
        marginY='6'
        spacing='3'
        paddingX='18px'
      >
        <Heading
          fontWeight={'bold'}
          size='md'
          lineHeight={'1.5'}
        >
          { project.title }
        </Heading>

        <Text
          noOfLines={2}
          fontSize={'sm'}
          color={'#999'}
        >
          { project.description }
        </Text>

        <Flex
          flexWrap={'wrap'}
          gap={3}
          marginBottom={'50px'}
          marginTop={'1rem'}
          position={'absolute'}
          bottom={'1.5rem'}
          left={'15px'}
        >
          <Button
            colorScheme='gray'
            variant='outline'
            size='xs'
            width={'18'}
            _hover={{ bg: '#6FCF97', color: '#000', border: '1px solid #6FCF97' }}
          >
            Article
          </Button>
          <Button
            colorScheme='gray'
            variant='outline'
            size='xs'
            width={'17'}
            _hover={{ bg: '#6FCF97', color: '#000', border: '1px solid #6FCF97' }}
          >
            Source
          </Button>
        </Flex>

      </Stack>
    </Card>
  )
}
