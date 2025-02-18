import {
  Flex,
  Heading,
  Text,
  Card,
  Stack,
  Button,
} from '@chakra-ui/react'
import NextLink from 'next/link'
import { theme } from '@/theme/theme'

import type { Project } from '../data/projects'

export default function Project(
  { project }:{ project: Project }) {
  return (
    <Card
      width={'290px'}
      minHeight={'220px'}
      backgroundColor={theme.colors.black}
      borderRadius={1}
      border={'1px solid #fff'}
      _hover={
        {
          border: '1px solid #6FCF97',
        }
      }
      color={'#fff'}
      paddingY={'15px'}
      position={'relative'}
      filter="drop-shadow(11px 11px 0px #000000)"
    >
      <Stack
        marginY='6'
        spacing='3'
        paddingX='18px'
      >
        <Heading
          fontWeight={'bold'}
          size={{
            base: 'sm',
            md: 'md',
          }}
          lineHeight={'1.5'}
        >
          { project.title }
        </Heading>

        <Text
          noOfLines={2}
          fontSize={{
            base: 'smaller',
            md: 'md',
          }}
          color={'#999'}
          marginBottom={'10px'}
        >
          { project.description }
        </Text>

        <Flex
          flexWrap={'wrap'}
          gap={3}
          marginBottom={'50px'}
          marginTop={'1rem'}
          bottom={'1.5rem'}
          left={'15px'}
        >
          {
            project.articleUrl && <>
              <NextLink href={`/projects${project.articleUrl}`} passHref>
                <Button
                  colorScheme='gray'
                  variant='outline'
                  size='xs'
                  borderRadius={0}
                  width={'18'}
                  _hover={{ bg: '#6FCF97', color: '#000', border: '1px solid #6FCF97' }}
                >
                  Article
                </Button>
              </NextLink>
            </>
          }
          {
            project.sourceUrl && <><NextLink href={project.sourceUrl} target='_blank' passHref>
                <Button
                  colorScheme='gray'
                  variant='outline'
                  size='xs'
                  borderRadius={0}
                  width={'17'}
                  _hover={{ bg: '#6FCF97', color: '#000', border: '1px solid #6FCF97' }}
                >
                  Source
                </Button>
              </NextLink>
            </>
          }
          {
            project.demoUrl && <><NextLink href={project.demoUrl} passHref target='_blank'>
              <Button
                colorScheme='gray'
                variant='outline'
                size='xs'
                borderRadius={0}
                width={'17'}
                _hover={{ bg: '#6FCF97', color: '#000', border: '1px solid #6FCF97' }}
              >
                Demo
              </Button>
            </NextLink>
            </>
          }
        </Flex>

      </Stack>
    </Card>
  )
}
