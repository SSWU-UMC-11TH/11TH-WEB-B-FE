import { readFile } from 'node:fs/promises'
import { basename, resolve } from 'node:path'

const mediaTypes = {
  svg: 'image/svg+xml',
  jpg: 'image/jpeg',
}

export async function publicAsset(directory: 'icons' | 'images', file: string) {
  const match = /^[a-z0-9][a-z0-9_.-]*\.(svg|jpg)$/i.exec(file)
  if (!match) return new Response(null, { status: 404 })

  const cwd = process.cwd()
  const root = basename(cwd) === 'next-app' ? resolve(cwd, '..') : cwd
  const extension = match[1].toLowerCase() as keyof typeof mediaTypes
  const asset = await readFile(resolve(root, 'public', directory, file)).catch((error: NodeJS.ErrnoException) => {
    if (error.code === 'ENOENT') return null
    throw error
  })
  if (!asset) return new Response(null, { status: 404 })

  return new Response(new Uint8Array(asset), {
    headers: { 'Content-Type': mediaTypes[extension] },
  })
}
