/* Upload the three films the site used to serve from Netlify's own CDN into
   Sanity's asset store, and print their CDN URLs.

   WHY THIS EXISTS
   On 9 Dec 2026 the Netlify team dropped from Pro to the Free plan, which is a
   HARD cap of 300 credits a month at 20 credits per GB — about 15 GB, shared by
   every project on the team, and every project PAUSES when it runs out. These
   three files were ~17 MB between them and were the biggest thing Netlify
   served: a phone opening the home page pulled 4 MB of hero film, and every
   visit to services.html 5–8 MB. Sanity's free plan carries 100 GB of asset
   bandwidth a month, already pays for the desktop hero film and every project
   photograph, and has room for these.

   It touches NO document. It only adds file assets, and Sanity names an asset
   after the SHA-1 of its bytes, so running it twice uploads nothing new and
   prints the same URLs. The URLs are then written into services.html and
   index.html by hand.

   Run (from studio/):
     npx sanity exec scripts/upload-static-videos.mjs --with-user-token
*/
import {getCliClient} from 'sanity/cli'
import fs from 'node:fs'
import path from 'node:path'
import {fileURLToPath} from 'node:url'

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..')
const FILES = [
  'assets/services-film.mp4',
  'assets/services-film-mobile.mp4',
  'assets/hero-mobile.mp4',
]

const client = getCliClient()
for (const rel of FILES) {
  const abs = path.join(ROOT, rel)
  const asset = await client.assets.upload('file', fs.createReadStream(abs), {
    filename: path.basename(abs),
    contentType: 'video/mp4',
  })
  console.log(`${rel}\t${(asset.size / 1048576).toFixed(2)} MB\t${asset._id}\t${asset.url}`)
}
