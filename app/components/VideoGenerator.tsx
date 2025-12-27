'use client'

import { useState } from 'react'

interface VideoGeneratorProps {
  onVideoGenerated: (video: any) => void
}

export function VideoGenerator({ onVideoGenerated }: VideoGeneratorProps) {
  const [topic, setTopic] = useState('')
  const [style, setStyle] = useState('educational')
  const [duration, setDuration] = useState('30')
  const [loading, setLoading] = useState(false)
  const [progress, setProgress] = useState('')
  const [generatedVideo, setGeneratedVideo] = useState<any>(null)

  const styles = [
    { value: 'educational', label: '📚 Educational', desc: 'Informative and instructive' },
    { value: 'funny', label: '😂 Funny', desc: 'Comedy and entertainment' },
    { value: 'motivational', label: '💪 Motivational', desc: 'Inspiring and uplifting' },
    { value: 'trending', label: '🔥 Trending', desc: 'Viral and trendy content' },
    { value: 'story', label: '📖 Story', desc: 'Narrative and storytelling' },
    { value: 'tutorial', label: '🎓 Tutorial', desc: 'Step-by-step guides' },
  ]

  const handleGenerate = async () => {
    if (!topic.trim()) {
      alert('Please enter a topic!')
      return
    }

    setLoading(true)
    setProgress('Generating AI script...')
    setGeneratedVideo(null)

    try {
      const response = await fetch('/api/generate-video', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ topic, style, duration }),
      })

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.error || 'Failed to generate video')
      }

      setProgress('Video generation complete!')
      setGeneratedVideo(data)
      onVideoGenerated(data)
    } catch (error: any) {
      alert(error.message || 'Failed to generate video')
      setProgress('')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="bg-gray-800 rounded-2xl shadow-2xl p-8">
      <h2 className="text-3xl font-bold mb-6 text-center text-purple-300">
        Generate YouTube Short
      </h2>

      <div className="space-y-6">
        <div>
          <label className="block text-sm font-semibold mb-2 text-gray-300">
            What should your video be about?
          </label>
          <input
            type="text"
            value={topic}
            onChange={(e) => setTopic(e.target.value)}
            placeholder="e.g., 'Top 5 productivity hacks', 'How to learn coding fast'"
            className="w-full px-4 py-3 rounded-lg bg-gray-700 text-white border border-gray-600 focus:border-purple-500 focus:outline-none"
          />
        </div>

        <div>
          <label className="block text-sm font-semibold mb-3 text-gray-300">
            Video Style
          </label>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
            {styles.map((s) => (
              <button
                key={s.value}
                onClick={() => setStyle(s.value)}
                className={`p-4 rounded-lg text-left transition-all ${
                  style === s.value
                    ? 'bg-purple-600 border-2 border-purple-400 shadow-lg'
                    : 'bg-gray-700 border-2 border-gray-600 hover:border-gray-500'
                }`}
              >
                <div className="font-semibold mb-1">{s.label}</div>
                <div className="text-xs text-gray-300">{s.desc}</div>
              </button>
            ))}
          </div>
        </div>

        <div>
          <label className="block text-sm font-semibold mb-2 text-gray-300">
            Duration: {duration} seconds
          </label>
          <input
            type="range"
            min="15"
            max="60"
            step="15"
            value={duration}
            onChange={(e) => setDuration(e.target.value)}
            className="w-full"
          />
          <div className="flex justify-between text-xs text-gray-400 mt-1">
            <span>15s</span>
            <span>30s</span>
            <span>45s</span>
            <span>60s</span>
          </div>
        </div>

        <button
          onClick={handleGenerate}
          disabled={loading || !topic.trim()}
          className="w-full bg-gradient-to-r from-purple-600 to-pink-600 text-white py-4 rounded-lg font-bold text-lg hover:from-purple-700 hover:to-pink-700 disabled:opacity-50 disabled:cursor-not-allowed transition-all shadow-lg hover:shadow-xl"
        >
          {loading ? '⏳ Generating...' : '✨ Generate Video'}
        </button>

        {loading && progress && (
          <div className="bg-gray-700 p-4 rounded-lg text-center">
            <div className="animate-pulse text-purple-300">{progress}</div>
          </div>
        )}

        {generatedVideo && (
          <div className="bg-gray-700 p-6 rounded-lg mt-6">
            <h3 className="text-xl font-bold mb-4 text-purple-300">✅ Generated Successfully!</h3>

            <div className="bg-gray-800 p-4 rounded-lg mb-4">
              <h4 className="font-semibold mb-2 text-green-400">📝 Script</h4>
              <p className="text-sm text-gray-300 whitespace-pre-wrap">{generatedVideo.script}</p>
            </div>

            {generatedVideo.hashtags && (
              <div className="bg-gray-800 p-4 rounded-lg mb-4">
                <h4 className="font-semibold mb-2 text-blue-400">🏷️ Hashtags</h4>
                <p className="text-sm text-gray-300">{generatedVideo.hashtags}</p>
              </div>
            )}

            {generatedVideo.title && (
              <div className="bg-gray-800 p-4 rounded-lg">
                <h4 className="font-semibold mb-2 text-yellow-400">📌 Title</h4>
                <p className="text-sm text-gray-300">{generatedVideo.title}</p>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  )
}
