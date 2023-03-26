import {
  Flex,
  Heading,
  Text,
  Card,
  CardHeader,
  CardBody,
  Stack,
  CardFooter,
  SimpleGrid,
  Button,
  Spacer,
} from '@chakra-ui/react'
import { theme } from '../pages/theme'

import type { Project } from '../data/projects'

export default function Project(
  { project }:{ project: Project }) {
  return (
    <Card
      width={'300px'}
      backgroundColor={'#19191B'}
      borderRadius={5}
      // border={'1px solid #6FCF97'} 'green'
      border={'1px solid #494949'}
      color={'#fff'}
      paddingY={'15px'}
    >
      <Stack
        marginY='6'
        spacing='3'
        paddingX='18px'
      >
        <Heading
          fontWeight={'bold'}
          size='sm'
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

        <Flex flexDirection={'row'} gap={2} marginBottom={'50px'}>
          <Button
            colorScheme='gray'
            variant='outline'
            size='xs'
            width={'16'}
          >
            Article
          </Button>
          <Button
            colorScheme='gray'
            variant='outline'
            size='xs'
            width={'16'}
          >
            Source
          </Button>
        </Flex>

      </Stack>
    </Card>
  )
}
