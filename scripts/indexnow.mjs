// Tell Bing (and other IndexNow engines) that the site's pages were added or updated,
// so they are re-crawled quickly. Bing's index also feeds ChatGPT Search and Copilot.
// The key file public/c8424d0fbc3e542ef20798c1106552ae.txt proves ownership; the key is public by design.
//
// Run after a deploy that adds or changes pages:  node scripts/indexnow.mjs
const HOST = 'www.angeltouch.in'
const KEY = 'c8424d0fbc3e542ef20798c1106552ae'

const res = await fetch('https://' + HOST + '/sitemap.xml')
if (!res.ok) throw new Error('Could not read the sitemap: HTTP ' + res.status)
const urlList = [...(await res.text()).matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1])
if (!urlList.length) throw new Error('The sitemap has no URLs')

const r = await fetch('https://api.indexnow.org/indexnow', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json; charset=utf-8' },
  body: JSON.stringify({ host: HOST, key: KEY, keyLocation: 'https://' + HOST + '/' + KEY + '.txt', urlList }),
})
console.log('Submitted ' + urlList.length + ' URLs to IndexNow: HTTP ' + r.status + (r.status === 200 || r.status === 202 ? ' (accepted)' : ' ' + (await r.text())))
