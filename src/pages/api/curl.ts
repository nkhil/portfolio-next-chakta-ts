import type { NextApiRequest, NextApiResponse } from 'next'

const message =
  "----------\n\nHi there, you've successfully used curl to reach me kind stranger or friend.\n\nIf you'd like to get in touch, you can do so via email. My email is my Github username, or my website domain (they're the same) @pm.me.\n\n----------"

export default async function handler(_req: NextApiRequest, res: NextApiResponse) {
  res.setHeader('Content-Type', 'text/plain')
  res.status(200).send(message)
}
