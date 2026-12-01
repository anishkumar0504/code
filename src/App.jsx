import { useState } from 'react'
import './App.css'

const imagePaths = Object.keys(import.meta.glob('/public/*.{jpeg,jpg,png,webp,avif,gif}'))
const groups = new Map()

for (const path of imagePaths) {
  const filename = path.slice('/public/'.length)
  const stem = filename.replace(/\.[^.]+$/, '')
  const match = stem.match(/^(\d+)\s*\.\s*(.+?)\s*(?:_(\d+))?$/)
  if (!match) continue

  const [, prefix, title, page] = match
  const number = Number(prefix)

  if (!groups.has(number)) {
    groups.set(number, { number, title: title.replace(/\.+$/, ''), images: [] })
  }

  groups.get(number).images.push({ filename, page: Number(page ?? 1) })
}

const topics = [...groups.values()].sort((a, b) => a.number - b.number)
for (const topic of topics) {
  topic.images.sort((a, b) => a.page - b.page)
}

export default function App() {
  const [selectedNumber, setSelectedNumber] = useState(topics[0]?.number)
  const selectedTopic = groups.get(selectedNumber)

  return (
    <main className="gallery">
      <h1>Circuit design and verification</h1>
      <label htmlFor="topic">Topic</label>
      <select
        id="topic"
        value={selectedNumber ?? ''}
        onChange={(event) => setSelectedNumber(Number(event.target.value))}
        disabled={!topics.length}
      >
        {!topics.length && <option value="">No topics available</option>}
        {topics.map(({ number, title }) => (
          <option key={number} value={number}>{number}. {title}</option>
        ))}
      </select>

      {selectedTopic && (
        <div className="gallery-images">
          {selectedTopic.images.map(({ filename, page }, index) => (
            <img
              key={filename}
              src={import.meta.env.BASE_URL + encodeURIComponent(filename)}
              alt={selectedTopic.images.length > 1
                ? `${selectedTopic.title}, page ${page}`
                : selectedTopic.title}
              loading={index === 0 ? 'eager' : 'lazy'}
            />
          ))}
        </div>
      )}
    </main>
  )
}
