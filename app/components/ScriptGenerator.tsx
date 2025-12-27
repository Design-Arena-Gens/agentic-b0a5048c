'use client'

import { useState } from 'react'

export function ScriptGenerator() {
  const [prompt, setPrompt] = useState('')
  const [niche, setNiche] = useState('general')
  const [loading, setLoading] = useState(false)
  const [scripts, setScripts] = useState<any[]>([])

  const niches = [
    { value: 'general', label: '🌐 General' },
    { value: 'tech', label: '💻 Technology' },
    { value: 'fitness', label: '💪 Fitness' },
    { value: 'cooking', label: '🍳 Cooking' },
    { value: 'finance', label: '💰 Finance' },
    { value: 'gaming', label: '🎮 Gaming' },
    { value: 'fashion', label: '👗 Fashion' },
    { value: 'travel', label: '✈️ Travel' },
  ]

  const handleGenerate = async () => {
    if (!prompt.trim()) {
      alert('Please enter a prompt!')
      return
    }

    setLoading(true)

    try {
      const response = await fetch('/api/generate-script', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ prompt, niche }),
      })

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.error || 'Failed to generate script')
      }

      setScripts(prev => [{ ...data, timestamp: new Date().toISOString() }, ...prev])
      setPrompt('')
    } catch (error: any) {
      alert(error.message || 'Failed to generate script')
    } finally {
      setLoading(false)
    }
  }

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text)
    alert('Copied to clipboard!')
  }

  return (
    <div className="bg-gray-800 rounded-2xl shadow-2xl p-8">
      <h2 className="text-3xl font-bold mb-6 text-center text-purple-300">
        AI Script Generator
      </h2>

      <div className="space-y-6 mb-8">
        <div>
          <label className="block text-sm font-semibold mb-2 text-gray-300">
            What kind of script do you need?
          </label>
          <textarea
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            placeholder="e.g., 'Write a script about the benefits of morning routines'"
            rows={3}
            className="w-full px-4 py-3 rounded-lg bg-gray-700 text-white border border-gray-600 focus:border-purple-500 focus:outline-none"
          />
        </div>

        <div>
          <label className="block text-sm font-semibold mb-3 text-gray-300">
            Content Niche
          </label>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            {niches.map((n) => (
              <button
                key={n.value}
                onClick={() => setNiche(n.value)}
                className={`p-3 rounded-lg text-center transition-all ${
                  niche === n.value
                    ? 'bg-purple-600 border-2 border-purple-400'
                    : 'bg-gray-700 border-2 border-gray-600 hover:border-gray-500'
                }`}
              >
                <div className="font-semibold text-sm">{n.label}</div>
              </button>
            ))}
          </div>
        </div>

        <button
          onClick={handleGenerate}
          disabled={loading || !prompt.trim()}
          className="w-full bg-gradient-to-r from-purple-600 to-pink-600 text-white py-4 rounded-lg font-bold text-lg hover:from-purple-700 hover:to-pink-700 disabled:opacity-50 disabled:cursor-not-allowed transition-all shadow-lg"
        >
          {loading ? '⏳ Generating...' : '✨ Generate Script'}
        </button>
      </div>

      {scripts.length > 0 && (
        <div className="space-y-4">
          <h3 className="text-xl font-bold text-purple-300 mb-4">Generated Scripts</h3>
          {scripts.map((script, index) => (
            <div key={index} className="bg-gray-700 p-6 rounded-lg">
              <div className="flex justify-between items-start mb-4">
                <div className="text-xs text-gray-400">
                  {new Date(script.timestamp).toLocaleString()}
                </div>
                <button
                  onClick={() => copyToClipboard(script.script)}
                  className="px-3 py-1 bg-purple-600 hover:bg-purple-700 rounded text-sm"
                >
                  📋 Copy
                </button>
              </div>

              <div className="bg-gray-800 p-4 rounded-lg mb-3">
                <div className="font-semibold mb-2 text-green-400">📝 Script</div>
                <p className="text-sm text-gray-300 whitespace-pre-wrap">{script.script}</p>
              </div>

              {script.hook && (
                <div className="bg-gray-800 p-4 rounded-lg mb-3">
                  <div className="font-semibold mb-2 text-yellow-400">🎣 Hook</div>
                  <p className="text-sm text-gray-300">{script.hook}</p>
                </div>
              )}

              {script.cta && (
                <div className="bg-gray-800 p-4 rounded-lg">
                  <div className="font-semibold mb-2 text-blue-400">📢 Call to Action</div>
                  <p className="text-sm text-gray-300">{script.cta}</p>
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
