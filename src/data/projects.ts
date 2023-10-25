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
    id: '61543462-ac3d-46de-8b38-a4bebbdad123',
    title: 'Leaderboard API',
    description: 'A REST api to manage leaderboards',
    articleUrl: '/leaderboard-api',
    sourceUrl: 'https://github.com/nkhil/leaderboard-api',
  },
  {
    id: 'ea9f08d5-a40f-411c-ac79-9d007ac862d5',
    title: 'Performance test helper',
    description: 'Library based on perf_hooks',
    articleUrl: '/performance-test-helper',
    sourceUrl: 'https://github.com/nkhil/perf-test-helper',
  },
  {
    id: 'afbfc969-80d7-4f66-a2d2-4a90546596f4',
    title: 'Remember numbers',
    description: 'Convert numbers into memorable strings',
    articleUrl: '/remember-numbers',
    sourceUrl: 'https://github.com/nkhil/remember-numbers',
  },
  {
    id: '03904343-2587-40ab-b84e-5bbdbf8d8503',
    title: 'Spending tracker',
    description: 'Web app to help track spending',
    sourceUrl: 'https://github.com/nkhil/spending-tracker',
    articleUrl: '/spending-tracker',
  },
  {
    id: '10d07c00-4065-4c5e-b8f0-d9db836341f4',
    title: 'Weather CLI',
    description: 'Get the weather in your CLI',
    articleUrl: 'https://google.com',
    sourceUrl: 'http://google.com'
  },
  {
    id: 'dfcd370c-1696-4706-b10e-6352dd8bc30e',
    title: 'Another one',
    description: 'This is just a placeholder',
  },
]
