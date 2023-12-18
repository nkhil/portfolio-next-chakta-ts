
function stripImageTags(text: string): string {
  const pattern = /!\[.*\]\(/g
  return text.replace(pattern, "")
}

export function generateDescriptionText(content: string) {
  const stripped = stripImageTags(content)
  const arr = stripped.split(' ')
  const len = arr.length
  if (len > 20) {
    return arr.slice(0, 20).join(' ') + '...'
  }

  return content
}
