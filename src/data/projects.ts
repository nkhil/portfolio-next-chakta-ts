export type Project = {
  id: string,
  title: string,
  description: string,
  articleUrl?: string,
  sourceUrl?: string,
  demoUrl?: string,
}

export const featuredProjects: Array<Project> = [
  {
    id: '61543462-AC3D-46DE-8B38-A4BEBBDAD123',
    title: 'Leaderboard API',
    description: 'A REST api to manage leaderboards',
    articleUrl: 'https://google.com',
    sourceUrl: 'http://google.com',
    demoUrl: 'https://google.com',
  },
  {
    id: 'EA9F08D5-A40F-411C-AC79-9D007AC862D5',
    title: 'Performance test helper',
    description: 'Library based on perf_hooks',
    sourceUrl: 'http://google.com'
  },
  {
    id: 'AFBFC969-80D7-4F66-A2D2-4A90546596F4',
    title: 'Remember numbers',
    description: 'Convert numbers into memorable strings',
    articleUrl: 'https://google.com',
    demoUrl: 'https://google.com',
  },
  {
    id: '03904343-2587-40AB-B84E-5BBDBF8D8503',
    title: 'Spending tracker',
    description: 'Web app to help track spending',
    sourceUrl: 'http://google.com'
  },
  {
    id: '10D07C00-4065-4C5E-B8F0-D9DB836341F4',
    title: 'Weather CLI',
    description: 'Get the weather in your CLI',
    articleUrl: 'https://google.com',
    sourceUrl: 'http://google.com'
  },
  {
    id: 'DFCD370C-1696-4706-B10E-6352DD8BC30E',
    title: 'Another one',
    description: 'This is just a placeholder',
  },
]
