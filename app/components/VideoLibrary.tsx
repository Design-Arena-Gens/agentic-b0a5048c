'use client'

interface VideoLibraryProps {
  videos: any[]
}

export function VideoLibrary({ videos }: VideoLibraryProps) {
  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text)
    alert('Copied to clipboard!')
  }

  if (videos.length === 0) {
    return (
      <div className="bg-gray-800 rounded-2xl shadow-2xl p-12 text-center">
        <div className="text-6xl mb-4">📹</div>
        <h3 className="text-2xl font-bold text-gray-300 mb-2">No videos yet</h3>
        <p className="text-gray-400">
          Generate your first YouTube Short to see it here!
        </p>
      </div>
    )
  }

  return (
    <div className="bg-gray-800 rounded-2xl shadow-2xl p-8">
      <h2 className="text-3xl font-bold mb-6 text-center text-purple-300">
        Video Library ({videos.length})
      </h2>

      <div className="space-y-6">
        {videos.map((video, index) => (
          <div key={index} className="bg-gray-700 p-6 rounded-lg">
            <div className="flex justify-between items-start mb-4">
              <div>
                <h3 className="text-lg font-bold text-purple-300 mb-1">
                  {video.title || `Video #${videos.length - index}`}
                </h3>
                <div className="text-xs text-gray-400">
                  {video.style && <span className="capitalize">{video.style}</span>}
                  {video.duration && <span> • {video.duration}s</span>}
                </div>
              </div>
              <div className="flex gap-2">
                <button
                  onClick={() => copyToClipboard(video.script)}
                  className="px-3 py-1 bg-purple-600 hover:bg-purple-700 rounded text-sm"
                >
                  📋 Copy Script
                </button>
              </div>
            </div>

            <div className="space-y-3">
              <div className="bg-gray-800 p-4 rounded-lg">
                <div className="font-semibold mb-2 text-green-400">📝 Script</div>
                <p className="text-sm text-gray-300 whitespace-pre-wrap">{video.script}</p>
              </div>

              {video.title && (
                <div className="bg-gray-800 p-4 rounded-lg">
                  <div className="font-semibold mb-2 text-yellow-400">📌 Title</div>
                  <p className="text-sm text-gray-300">{video.title}</p>
                </div>
              )}

              {video.hashtags && (
                <div className="bg-gray-800 p-4 rounded-lg">
                  <div className="font-semibold mb-2 text-blue-400">🏷️ Hashtags</div>
                  <p className="text-sm text-gray-300">{video.hashtags}</p>
                </div>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
