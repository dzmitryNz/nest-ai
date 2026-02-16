import homePage from '../pages/homePage'

fixture`Github User Search`
  .beforeEach(async t => {
    await homePage.goto()
  })

test('should display user list', async t => {
  // #region agent log
  const domInfo = await t.eval(() => {
    const inputs = Array.from(document.querySelectorAll('input')).map(i => ({
      type: i.type,
      placeholder: (i.placeholder || '').substring(0, 60),
      name: i.name || '',
      id: i.id || ''
    }))
    const headings = Array.from(document.querySelectorAll('h1, h2, h3')).map(h => ({
      tag: h.tagName,
      text: (h.textContent || '').trim().substring(0, 100)
    }))
    const searchSelCount = document.querySelectorAll('input[type="search"], input[placeholder*="search"]').length
    const h1Count = document.querySelectorAll('h1').length
    return { inputs, headings, searchSelCount, h1Count }
  })
  await fetch('http://127.0.0.1:7242/ingest/bf360749-355b-4b65-8aa8-c02a51f9a5c1', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ location: 'homepageTest.js:firstTest', message: 'DOM snapshot', data: domInfo, timestamp: Date.now(), hypothesisId: 'A,B,C' }) }).catch(() => {})
  // #endregion
  await t.expect(homePage.posts.count).gte(1)
})

test('should display title and users on load', async t => {
  await t.expect(homePage.siteTitle.visible).ok()
  await t.expect(homePage.posts.count).gte(1)
})
