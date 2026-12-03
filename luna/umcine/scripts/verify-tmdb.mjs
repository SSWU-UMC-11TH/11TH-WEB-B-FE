import assert from 'node:assert/strict'

const origin = 'http://127.0.0.1:3001'

async function movieRequest(operation, input = {}) {
  return fetch(`${origin}/api/movies/${operation}?${new URLSearchParams(input)}`)
}

try {
  const first = await movieRequest('popular', { page: '1' })
  assert.equal(first.status, 200)
  const popular = await first.json()
  assert.ok(popular.results.length > 0)

  const next = await movieRequest('popular', { page: '2' })
  assert.equal(next.status, 200)
  assert.equal((await next.json()).page, 2)

  const search = await movieRequest('search', { query: 'Matrix' })
  assert.equal(search.status, 200)
  assert.ok((await search.json()).total_results > 0)

  const empty = await movieRequest('search', { query: 'zzzz_umcine_no_result_987654321' })
  assert.equal(empty.status, 200)
  assert.equal((await empty.json()).results.length, 0)

  const id = String(popular.results[0].id)
  const detail = await movieRequest('detail', { id })
  assert.equal(detail.status, 200)
  assert.equal(String((await detail.json()).id), id)
  assert.equal((await movieRequest('detail', { id: '1e3' })).status, 400)
  assert.equal((await movieRequest('detail', { id: '2147483647' })).status, 404)

  for (const path of ['/', '/search?query=Matrix', `/movies/${id}`]) {
    const response = await fetch(origin + path)
    assert.equal(response.status, 200)
    assert.match(response.headers.get('content-type'), /text\/html/)
  }

  console.log('Popular pages, search, empty results, detail, invalid and missing IDs, and page routes: PASS')
} catch (error) {
  console.error(error instanceof Error ? error.message : 'Movie verification failed')
  process.exitCode = 1
}
