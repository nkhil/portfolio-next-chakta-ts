import {
  Code,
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
  Box,
  IconButton,
} from '@chakra-ui/react'
import ReactMarkdown from 'react-markdown'
import remarkGfm from 'remark-gfm'
import rehypeRaw from 'rehype-raw'
import { Prism as SyntaxHighlighter} from 'react-syntax-highlighter'
import { coldarkDark } from 'react-syntax-highlighter/dist/cjs/styles/prism'
import { CodeProps } from "react-markdown/lib/ast-to-react"
import { useState } from 'react'

// Copy icon component
const CopyIcon = () => (
  <svg
    width="16"
    height="16"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <rect x="9" y="9" width="13" height="13" rx="2" ry="2"></rect>
    <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"></path>
  </svg>
)

// Check icon component
const CheckIcon = () => (
  <svg
    width="16"
    height="16"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <polyline points="20 6 9 17 4 12"></polyline>
  </svg>
)

// CodeBlock wrapper with copy functionality
function CodeBlockWithCopy({ children, language }: { children: string, language: string }) {
  const [copied, setCopied] = useState(false)

  const handleCopy = async () => {
    await navigator.clipboard.writeText(children)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <Box position="relative" my={4}>
      <IconButton
        aria-label="Copy code"
        icon={copied ? <CheckIcon /> : <CopyIcon />}
        size="sm"
        position="absolute"
        top={2}
        right={2}
        zIndex={1}
        onClick={handleCopy}
        colorScheme={copied ? "green" : "gray"}
        variant="ghost"
        _hover={{ bg: 'whiteAlpha.200' }}
      />
      <SyntaxHighlighter
        language={language}
        PreTag="div"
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
        {children}
      </SyntaxHighlighter>
    </Box>
  )
}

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
              <CodeBlockWithCopy language={match[1]}>
                {String(children).replace(/\n$/, '')}
              </CodeBlockWithCopy>
            ) : (
              <Code
                className={className}
                bg="whiteAlpha.200"
                px={1.5}
                py={0.5}
                borderRadius="md"
                fontFamily='"JetBrains Mono", monospace'
                fontSize="0.9em"
                wordBreak="break-word"
                whiteSpace="pre-wrap"
                {...props}
              >
                {children}
              </Code>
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
