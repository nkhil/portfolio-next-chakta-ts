import {
  Container,
  Divider,
  Heading,
  Image,
  Link,
  ListItem,
  OrderedList,
  Table,
  TableContainer,
  Tbody,
  Text,
  Th,
  Thead,
  Tr,
  UnorderedList,
  useMediaQuery,
} from '@chakra-ui/react'
import ReactMarkdown from 'react-markdown'
import remarkGfm from 'remark-gfm'
import rehypeRaw from 'rehype-raw'
import { Prism as SyntaxHighlighter} from 'react-syntax-highlighter'
import { coldarkDark } from 'react-syntax-highlighter/dist/cjs/styles/prism'
import { CodeProps } from "react-markdown/lib/ast-to-react"

export default function BlogContent({ markdown }: { markdown: string }) {
  const [isLessThan780px] = useMediaQuery('(max-width: 780px)');

  return (
    <Container maxW={'container.md'}>
      <ReactMarkdown
        remarkPlugins={[remarkGfm]}
        rehypePlugins={[rehypeRaw]}
        components={{
          h1: (props) => <Heading marginBottom={10} size={{ base: 'lg', md: 'md' }} {...props} />,
          h2: (props) => <Heading marginBottom={6} marginTop={'40px'} size={{ base: 'lg', md: 'md' }} {...props} />,
          h3: (props) => <Heading my={4} fontSize={{ base: 'xs', md: 'md' }} {...props} />,
          p: (props) => <Text my={4} lineHeight={'180%'} fontSize={{ base: 'lg', md: 'md' }} color={'textColor'} {...props} />,
          ul: (props) => <UnorderedList my={4} fontSize={{ base: 'lg', md: 'md' }} {...props} />,
          ol: (props) => <OrderedList my={4} fontSize={{ base: 'lg', md: 'md' }} {...props} />,
          li: ListItem,
          hr: Divider,
          a: (props) => (
            <Link
              paddingBottom={'2px'}
              borderBottom={'1px solid #fff'}
              href={props.href}
              color={'brand.50'}
              isExternal
              _hover={{ textDecoration: 'none', color: '#6FCF97', borderBottom: 'none' }}
            >
              {props.children}
            </Link>
          ),
          img: (props) => (
            <Image
              my={8}
              shadow={'lg'}
              htmlWidth={'100%'}
              htmlHeight={'auto'}
              src={props.src}
              alt={props.alt}
              {...props}
            />
          ),
          code({ node, inline, className, children, ...props } : CodeProps) {
            const match = /language-(\w+)/.exec(className || '')
            return !inline && match ? (
              <SyntaxHighlighter
                language={match[1]}
                PreTag="div"
                {...props}
                style={{
                  ...coldarkDark,
                  'code[class*="language-"]': {
                    ...coldarkDark['code[class*="language-"]'],
                    fontFamily: '"JetBrains Mono", monospace',
                  },
                  'pre[class*="language-"]': {
                    ...coldarkDark['pre[class*="language-"]'],
                    fontFamily: '"JetBrains Mono", monospace',
                  }
                }}
              >
                {String(children).replace(/\n$/, '')}
              </SyntaxHighlighter>
            ) : (
              <code className={className} {...props}>
                {children}
              </code>
            )
          },
          table: (props) => (
            <TableContainer
              w={isLessThan780px ? '17rem' : '16rem'}
              overflowX={'scroll'}
              whiteSpace={'pre-wrap'}
            >
              <Table my={4} variant="striped" colorScheme={'gray'} {...props} />
            </TableContainer>
          ),
          thead: Thead,
          tr: Tr,
          th: Th,
          tbody: Tbody
        }}
      >
        { markdown}
      </ReactMarkdown>
    </Container>
  )
}
