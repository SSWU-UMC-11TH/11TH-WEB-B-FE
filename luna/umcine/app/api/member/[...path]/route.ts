import { NextResponse } from 'next/server'

const allowed: Record<string, RegExp> = {
  GET: /^(members\/me|members\/(email|nickname)\/[^/]+|members\/[1-9]\d*\/ratings|favorites(\/[1-9]\d*)?)$/,
  POST: /^(auth\/login|members|favorites|ratings)$/,
  PATCH: /^(members\/me|ratings\/[1-9]\d*)$/,
  DELETE: /^(favorites|ratings)\/[1-9]\d*$/,
}

function proxyError(code: string, message: string, status: number) {
  return NextResponse.json({ code, message }, {
    status,
    headers: { 'Cache-Control': 'private, no-store' },
  })
}

function isValidBaseUrl(base: string, isProduction: boolean) {
  const allowedScheme = isProduction ? /^https:\/\//i : /^https?:\/\//i
  if (!allowedScheme.test(base) || /[?#\\\s]/.test(base)) return false

  try {
    const url = new URL(base)
    return Boolean(url.hostname) && !url.username && !url.password
  } catch {
    return false
  }
}

async function forward(request: Request, { params }: { params: Promise<{ path: string[] }> }) {
  const { path } = await params
  if (!allowed[request.method]?.test(path.join('/')) || path.some(segment => segment === '.' || segment === '..' || segment.includes('/'))) {
    return new NextResponse(null, { status: 404 })
  }

  const isProduction = process.env.NODE_ENV === 'production'
  const configuredBase = process.env.MEMBER_API_BASE_URL?.trim()
  if (isProduction && !configuredBase) {
    console.error('[member-api] MEMBER_API_BASE_URL_MISSING')
    return proxyError('MEMBER_API_BASE_URL_MISSING', '회원 서버 주소가 설정되지 않았어요.', 500)
  }

  const base = (configuredBase || 'http://localhost:3000').replace(/\/+$/, '')
  if (!isValidBaseUrl(base, isProduction)) {
    console.error('[member-api] MEMBER_API_BASE_URL_INVALID')
    return proxyError('MEMBER_API_BASE_URL_INVALID', '회원 서버 주소 설정이 올바르지 않아요.', 500)
  }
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
  } catch (error) {
    const name = error instanceof Error && /^[A-Za-z]*Error$/.test(error.name) ? error.name : 'UnknownError'
    const cause = error instanceof Error ? error.cause : undefined
    const rawCode = cause && typeof cause === 'object' && 'code' in cause ? cause.code : undefined
    const causeCode = typeof rawCode === 'string' && /^[A-Z][A-Z0-9_]{1,63}$/.test(rawCode) ? rawCode : undefined

    if (name === 'TimeoutError' || /TIMEOUT|TIMEDOUT/.test(causeCode ?? '')) {
      console.error('[member-api] MEMBER_API_TIMEOUT', { name, causeCode })
      return proxyError('MEMBER_API_TIMEOUT', '회원 서버 응답 시간이 초과됐어요.', 504)
    }

    const code = /TLS|SSL|CERT|UNABLE_TO_VERIFY|UNABLE_TO_GET_ISSUER|SELF_SIGNED/.test(causeCode ?? '')
      ? 'MEMBER_API_TLS_ERROR'
      : 'MEMBER_API_CONNECTION_ERROR'
    console.error('[member-api]', code, { name, causeCode })
    return proxyError(code, '회원 서버에 연결할 수 없어요.', 502)
  }
}

export { forward as GET, forward as POST, forward as PATCH, forward as DELETE }
