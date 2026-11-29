import { NextResponse } from 'next/server'

const allowed: Record<string, RegExp> = {
  GET: /^(members\/me|members\/(email|nickname)\/[^/]+|members\/[1-9]\d*\/ratings|favorites(\/[1-9]\d*)?)$/,
  POST: /^(auth\/login|members|favorites|ratings)$/,
  PATCH: /^(members\/me|ratings\/[1-9]\d*)$/,
  DELETE: /^(favorites|ratings)\/[1-9]\d*$/,
}

async function forward(request: Request, { params }: { params: Promise<{ path: string[] }> }) {
  const { path } = await params
  if (!allowed[request.method]?.test(path.join('/')) || path.some(segment => segment === '.' || segment === '..' || segment.includes('/'))) {
    return new NextResponse(null, { status: 404 })
  }

  const base = (process.env.MEMBER_API_BASE_URL || 'http://localhost:3000').replace(/\/+$/, '')
  const headers = new Headers({ Accept: 'application/json' })
  const authorization = request.headers.get('authorization')
  if (authorization) headers.set('authorization', authorization)
  const hasBody = request.method === 'POST' || request.method === 'PATCH'
  if (hasBody) headers.set('content-type', 'application/json')

  try {
    const response = await fetch(`${base}/${path.map(encodeURIComponent).join('/')}`, {
      method: request.method,
      headers,
      body: hasBody ? await request.text() : undefined,
      cache: 'no-store',
      redirect: 'error',
      signal: AbortSignal.timeout(10_000),
    })
    const responseHeaders = new Headers({ 'Cache-Control': 'private, no-store' })
    const contentType = response.headers.get('content-type')
    if (contentType) responseHeaders.set('content-type', contentType)
    return new NextResponse(response.body, { status: response.status, headers: responseHeaders })
  } catch {
    return NextResponse.json({ message: '회원 서버에 연결할 수 없어요.' }, {
      status: 502,
      headers: { 'Cache-Control': 'private, no-store' },
    })
  }
}

export { forward as GET, forward as POST, forward as PATCH, forward as DELETE }
