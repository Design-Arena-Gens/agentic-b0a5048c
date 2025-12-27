'use client'

import { useState } from 'react'
import { VideoGenerator } from './components/VideoGenerator'
import { ScriptGenerator } from './components/ScriptGenerator'
import { VideoLibrary } from './components/VideoLibrary'

export default function Home() {
  const [activeTab, setActiveTab] = useState<'generate' | 'script' | 'library'>('generate')
  const [generatedVideos, setGeneratedVideos] = useState<any[]>([])

  const handleVideoGenerated = (video: any) => {
    setGeneratedVideos(prev => [video, ...prev])
  }

  return (
    <main className="min-h-screen bg-gradient-to-br from-gray-900 via-purple-900 to-gray-900">
      <div className="container mx-auto px-4 py-8">
        <div className="text-center mb-12">
          <h1 className="text-5xl font-bold mb-4 bg-gradient-to-r from-purple-400 via-pink-400 to-red-400 text-transparent bg-clip-text">
            YouTube Shorts AI Agent
          </h1>
          <p className="text-gray-300 text-lg">
            Automate your YouTube Shorts creation with AI-powered content generation
          </p>
        </div>

        <div className="flex justify-center mb-8 gap-4">
          <button
            onClick={() => setActiveTab('generate')}
            className={`px-6 py-3 rounded-lg font-semibold transition-all ${
              activeTab === 'generate'
                ? 'bg-purple-600 text-white shadow-lg scale-105'
                : 'bg-gray-800 text-gray-300 hover:bg-gray-700'
            }`}
          >
            🎬 Generate Video
          </button>
          <button
            onClick={() => setActiveTab('script')}
            className={`px-6 py-3 rounded-lg font-semibold transition-all ${
              activeTab === 'script'
                ? 'bg-purple-600 text-white shadow-lg scale-105'
                : 'bg-gray-800 text-gray-300 hover:bg-gray-700'
            }`}
          >
            📝 AI Scripts
          </button>
          <button
            onClick={() => setActiveTab('library')}
            className={`px-6 py-3 rounded-lg font-semibold transition-all ${
              activeTab === 'library'
                ? 'bg-purple-600 text-white shadow-lg scale-105'
                : 'bg-gray-800 text-gray-300 hover:bg-gray-700'
            }`}
          >
            📚 Library ({generatedVideos.length})
          </button>
        </div>

        <div className="max-w-6xl mx-auto">
          {activeTab === 'generate' && (
            <VideoGenerator onVideoGenerated={handleVideoGenerated} />
          )}
          {activeTab === 'script' && <ScriptGenerator />}
          {activeTab === 'library' && <VideoLibrary videos={generatedVideos} />}
        </div>
      </div>
    </main>
  )
}
