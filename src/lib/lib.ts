import fs from 'fs'
import { join } from 'path'
import matter from 'gray-matter'

export enum DirectoryType {
  PROJECT,
  BLOG,
}

function getPostsDirectory(type: DirectoryType) {
  switch (type) {
    case DirectoryType.PROJECT:
      return join(process.cwd(), '_projects')
    case DirectoryType.BLOG:
      return join(process.cwd(), '_blog')
    default:
      throw new Error(`Unexpected directory type found. Expected ${DirectoryType.PROJECT} or ${DirectoryType.BLOG}`)
  }
}

export function getPostSlugs(directoryType: DirectoryType) {
  return fs.readdirSync(getPostsDirectory(directoryType))
}

export function getPostBySlug(slug: string, directoryType: DirectoryType, fields: string[] = []) {
  const realSlug = slug.replace(/\.md$/, '')
  const fullPath = join(getPostsDirectory(directoryType), `${realSlug}.md`)
  const fileContents = fs.readFileSync(fullPath, 'utf8')
  const { data, content } = matter(fileContents)

  type Items = {
    [key: string]: string
  }

  const items: Items = {}

  fields.forEach((field) => {
    if (field === 'slug') {
      items[field] = realSlug
    }

    if (field === 'content') {
      items[field] = content
    }

    if (typeof data[field] !== 'undefined') {
      items[field] = data[field]
    }
  })

  return items
}

export function getAllPosts(directoryType: DirectoryType, fields: string[] = []) {
  const slugs = getPostSlugs(directoryType)
  const posts = slugs
    .map((slug) => getPostBySlug(slug, directoryType, fields))
    .sort((post1, post2) => (post1.date > post2.date ? -1 : 1))
  return posts
}
