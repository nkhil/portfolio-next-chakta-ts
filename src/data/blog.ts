export type BlogPost = {
  title: string,
  path: string,
  id: string,
}

export const featuredBlogPosts: Array<BlogPost> = [
  {
    id: 'DF253341-24D3-49F4-BDF8-F822D6F36C06',
    title: 'Breaking down the .well-known/jwks response',
    path: 'blog/well-known-jwks-response-explanation'
  },
  {
    title: 'A practical guide to envelope encryption',
    path: '/blog/envelope-encryption',
    id: '0201974F-0239-460A-BF69-829D278A9586',
  },
  {
    title: 'RSA encryption in nodejs with code samples',
    path: '/blog/rsa-encryption-in-nodejs',
    id: 'B7DB105D-4E3E-44CD-8674-966ED70BD874',
  },
  {
    title: 'Using Gauss summation to add numbers faster',
    path: '/blog/gauss-summation-algorithmic-complexity',
    id: '5B83B627-8A9A-4CF1-84F5-0738AB812EE5',
  },
  {
    title: 'Convert an OpenSSH key into an RSA PKCS1 format',
    path: '/blog/convert-openssh-key-to-rsa-pkcs1',
    id: '75954F8D-935F-4F29-9415-A61910307FFD',
  },
  {
    title: 'How mutating state can lead to bugs in software',
    path: '/blog/functional-programming-mutating-state-bugs',
    id: '98396B23-1E5D-4C4C-89BF-1333218B1BCD',
  },
  {
    title: 'Testing stdout in Node.js using Jest',
    path: '/blog/testing-stdout-in-node-js-jest',
    id: 'CB28DAAD-0AB7-4EED-9093-FD04BCB4B6EA',
  },
]

export const blogPosts: Array<BlogPost> = [
  {
    id: 'DF253341-24D3-49F4-BDF8-F822D6F36C06',
    title: 'Breaking down the .well-known/jwks response',
    path: 'blog/well-known-jwks-response-explanation'
  },
  {
    id: '01c9f237-b32e-4bde-9c2c-54a5e583bd1f',
    title: 'Examples of closures in JavaScript',
    path: '/blog/examples-javascript-closures'
  },
  {
    id: 'c8321540-fc28-4a2c-8a47-ebb514197bef',
    title: 'How I came to love small objects and methods in Ruby',
    path: '/blog/love-ruby'
  },
  {
    id: '1a86e303-9493-4a18-ba91-c5c954a0ac5e',
    title: 'How to make a word replacement Chrome extension',
    path: '/blog/word-replacement-chrome-extension'
  },
  {
    id: '4a907ba9-9feb-417e-8a45-10e5babec27a',
    title: 'Unit testing using sinon sandbox',
    path: '/blog/unit-testing-sinon-sandbox'
  },
  {
    id: 'b573ab4f-6319-43cc-b09a-ea75b8e43372',
    title: 'How to use the JavaScript fetch API to get UK bank holidays (step by step)',
    path: '/blog/javascript-fetch-api-uk-bank-holidays'
  },
  {
    id: '976c2355-50f1-43e2-9466-5ce646130e99',
    title: 'How to Group an array of objects',
    path: '/blog/group-array-objects-in-javascript'
  },
  {
    id: '8bb7dd55-6170-4d10-b8ad-4f3c0ba31335',
    title: 'Using Sinon calledWith to assert that a function was called correctly',
    path: '/blog/using-sinon-js-calledwith'
  },
  {
    id: '33bf3651-b760-4ac7-9acd-ea454413fc91',
    title: 'Quick introduction to hoisting in JavaScript',
    path: '/blog/understanding-hoisting'
  },
  {
    id: '53f6cd8e-a9f9-420d-be49-56efb54d72a7',
    title: 'Bash script to dynamically open web pages straight from the terminal',
    path: '/blog/bash-script-dynamically-open-pages'
  },
  {
    id: '0630f9c6-6fa9-4426-b775-6f49a967cd24',
    title: 'How mutating state can lead to bugs in software (with examples)',
    path: '/blog/functional-programming-mutating-state-bugs'
  },
  {
    id: '6b2bd735-3957-486e-af49-0bcf9a2c945a',
    title: 'Setting up an express service using Swagger 3.0',
    path: '/blog/open-api-swagger-3-setup'
  },
  {
    id: '13be39a1-8378-4c2e-83ff-441306050064',
    title: 'Quickly change k8s context using kubectl',
    path: '/blog/kubernetes-kubectl-get-change-context'
  },
  {
    id: '7293cfb9-c2c2-4b0c-8c51-c992450ead47',
    title: 'How require and module.exports in node works',
    path: '/blog/how-require-module-exports-in-node-works'
  },
  {
    id: '8f8201d5-c12b-47cd-b84d-86d935eb1cc9',
    title: '5 things that happen every time you require a file in node',
    path: '/blog/5-things-that-happen-node-require'
  },
  {
    id: '41a3648e-eae7-4b6d-8e17-dc6d935ffaa2',
    title: 'How to create a new S3 bucket and add files to a specific folder using local stack',
    path: '/blog/aws-s3-create-bucket-copy-files-localstack'
  },
  {
    id: '64f9864b-6c7b-454e-b22e-de8380e48f7b',
    title: 'Quick gotcha: localstack returning BadRequest',
    path: '/blog/localstack-container-badrequest-error'
  },
  {
    id: 'da65eb85-40d4-44a2-a367-88b9502c7f46',
    title: 'Testing stdout in Node.js using Jest',
    path: '/blog/testing-stdout-in-node-js-jest'
  },
]
