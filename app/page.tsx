'use client'

import { useSearchParams } from 'next/navigation'
import { Tweet } from 'react-tweet'
import { Suspense } from 'react'

function TweetGrid() {
  const searchParams = useSearchParams()
  const idsParam = searchParams.get('ids') || ''
  const keyword = searchParams.get('q') || searchParams.get('keyword') || ''
  
  const ids = idsParam
    .split(',')
    .map(id => id.trim())
    .filter(id => /^\d+$/.test(id))

  if (ids.length === 0) {
    return (
      <div className="empty">
        <h2>🐦 Tweet Preview</h2>
        <p>Add tweet IDs to the URL to preview them</p>
        <code>?ids=1234567890,0987654321&q=keyword</code>
      </div>
    )
  }

  return (
    <>
      <div className="header">
        <h1>
          🐦 Tweet Preview
          <span className="count">{ids.length} tweets</span>
        </h1>
        {keyword && <p>Keyword: <strong>{keyword}</strong></p>}
        
        <details className="copy-section">
          <summary>Copy Data</summary>
          <pre>
{`Links:
${ids.map(id => `https://x.com/i/status/${id}`).join('\n')}

IDs Array:
${JSON.stringify(ids)}`}
          </pre>
        </details>
      </div>

      <div className="grid">
        {ids.map((id) => (
          <div key={id} className="tweet-card">
            <Tweet id={id} />
          </div>
        ))}
      </div>
    </>
  )
}

export default function Page() {
  return (
    <Suspense fallback={<div className="empty">Loading...</div>}>
      <TweetGrid />
    </Suspense>
  )
}
