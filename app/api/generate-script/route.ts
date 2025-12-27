import { NextRequest, NextResponse } from 'next/server'

export async function POST(req: NextRequest) {
  try {
    const { prompt, niche } = await req.json()

    if (!prompt) {
      return NextResponse.json(
        { error: 'Prompt is required' },
        { status: 400 }
      )
    }

    // Simulate AI script generation
    const script = await generateAIScript(prompt, niche)
    const hook = generateHook(prompt)
    const cta = generateCTA(niche)

    return NextResponse.json({
      script,
      hook,
      cta,
      niche,
      prompt,
    })
  } catch (error: any) {
    console.error('Error generating script:', error)
    return NextResponse.json(
      { error: error.message || 'Failed to generate script' },
      { status: 500 }
    )
  }
}

async function generateAIScript(prompt: string, niche: string): Promise<string> {
  // Simulated AI generation - in production, integrate with OpenAI
  const nicheContext: Record<string, string> = {
    tech: 'focusing on technology, gadgets, and innovation',
    fitness: 'focusing on health, exercise, and wellness',
    cooking: 'focusing on recipes, cooking tips, and food',
    finance: 'focusing on money management, investing, and wealth',
    gaming: 'focusing on video games, esports, and gaming culture',
    fashion: 'focusing on style, trends, and personal fashion',
    travel: 'focusing on destinations, travel tips, and adventures',
    general: 'with broad appeal and universal interest',
  }

  const context = nicheContext[niche] || nicheContext.general

  return `[HOOK - First 3 seconds]
Attention-grabbing opening related to: ${prompt}

[MAIN CONTENT - Core message]
Here's the key insight: ${prompt}

Breaking it down for you:
• First important point that ${context}
• Second crucial element that viewers need to know
• Third game-changing factor that makes all the difference

[VISUAL CUES]
[Show relevant imagery/text overlays here]
[Quick cuts to maintain engagement]
[On-screen graphics to emphasize points]

[MIDDLE SECTION - Value delivery]
Now here's what most people don't realize about this...

The secret is understanding how these elements work together.
When you apply this approach, you'll notice immediate results.

[BUILDING TO CLIMAX]
This is the part that changes everything...

[CALL TO ACTION - Last 5 seconds]
If you found this valuable, hit that like button!
Follow for more content ${context}!
Drop a comment with your thoughts!

[END SCREEN]
See you in the next one! 👋

---
SCRIPT LENGTH: Approximately 45-60 seconds when spoken naturally
TONE: Energetic, engaging, and conversational
PACING: Quick cuts every 2-3 seconds to maintain attention`
}

function generateHook(prompt: string): string {
  const hooks = [
    `🚨 Stop scrolling! You need to see this about ${prompt}`,
    `🔥 This ${prompt} hack will blow your mind!`,
    `⚡ Wait! Before you skip, watch this about ${prompt}`,
    `💡 Nobody talks about ${prompt} like this...`,
    `🎯 The truth about ${prompt} that nobody tells you`,
    `✨ I just discovered something crazy about ${prompt}`,
  ]

  return hooks[Math.floor(Math.random() * hooks.length)]
}

function generateCTA(niche: string): string {
  const ctas: Record<string, string[]> = {
    tech: [
      'Follow for more tech tips! 💻',
      'Like if you love technology! ⚡',
      'Comment your favorite tech gadget! 🔥',
    ],
    fitness: [
      'Follow for daily fitness motivation! 💪',
      'Save this workout for later! 🏋️',
      'Tag your gym partner! 🔥',
    ],
    cooking: [
      'Follow for more recipes! 🍳',
      'Save this recipe! 😋',
      'Tag someone who needs to try this! 👨‍🍳',
    ],
    finance: [
      'Follow for money tips! 💰',
      'Save this financial advice! 💵',
      'Tag someone building wealth! 📈',
    ],
    gaming: [
      'Follow for gaming content! 🎮',
      'Like if you love this game! 🕹️',
      'Comment your main! 👾',
    ],
    fashion: [
      'Follow for style tips! 👗',
      'Save this outfit idea! ✨',
      'Tag your fashionista friend! 💃',
    ],
    travel: [
      'Follow for travel tips! ✈️',
      'Save this destination! 🗺️',
      'Tag your travel buddy! 🌍',
    ],
    general: [
      'Follow for more content! ⭐',
      'Like and share if this helped! 🙌',
      'Comment your thoughts below! 💭',
    ],
  }

  const options = ctas[niche] || ctas.general
  return options[Math.floor(Math.random() * options.length)]
}
