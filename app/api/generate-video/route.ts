import { NextRequest, NextResponse } from 'next/server'

const SYSTEM_PROMPT = `You are an expert YouTube Shorts content creator. Create engaging, viral-worthy scripts optimized for short-form vertical video content. Focus on:
- Strong hooks in the first 3 seconds
- Clear, concise delivery
- Visual storytelling opportunities
- Engaging pacing and rhythm
- Strong call-to-action at the end`

export async function POST(req: NextRequest) {
  try {
    const { topic, style, duration } = await req.json()

    if (!topic) {
      return NextResponse.json(
        { error: 'Topic is required' },
        { status: 400 }
      )
    }

    const stylePrompts: Record<string, string> = {
      educational: 'Create an informative, educational script that teaches viewers something valuable.',
      funny: 'Create a humorous, entertaining script that makes viewers laugh.',
      motivational: 'Create an inspiring, motivational script that energizes and uplifts viewers.',
      trending: 'Create a viral, trendy script using current social media trends and formats.',
      story: 'Create a compelling narrative story script with a clear beginning, middle, and end.',
      tutorial: 'Create a step-by-step tutorial script that guides viewers through a process.',
    }

    const prompt = `${stylePrompts[style] || stylePrompts.educational}

Topic: ${topic}
Duration: ${duration} seconds
Format: YouTube Shorts (vertical video, 9:16 aspect ratio)

Create a complete script that includes:
1. A powerful hook (first 3 seconds)
2. Main content (engaging and concise)
3. Strong call-to-action (last 5 seconds)

The script should be natural, conversational, and optimized for voice-over. Include visual cues in [brackets] where relevant.`

    // Simulate AI generation (in production, you'd use OpenAI API here)
    const script = await generateScript(prompt, style, topic, duration)

    const hashtags = generateHashtags(topic, style)
    const title = generateTitle(topic, style)

    return NextResponse.json({
      script,
      hashtags,
      title,
      style,
      duration,
      topic,
      timestamp: new Date().toISOString(),
    })
  } catch (error: any) {
    console.error('Error generating video:', error)
    return NextResponse.json(
      { error: error.message || 'Failed to generate video' },
      { status: 500 }
    )
  }
}

async function generateScript(prompt: string, style: string, topic: string, duration: string): Promise<string> {
  // Simulated AI response - in production, integrate with OpenAI API
  const scripts: Record<string, string> = {
    educational: `[Open with text overlay]
"Want to know the secret to ${topic}?"

[Cut to direct camera]
Here's what nobody tells you about ${topic}.

First, understand this key concept...
[Visual: Show relevant imagery]

Second, apply this simple technique...
[Visual: Demonstrate the technique]

Third, avoid this common mistake...
[Visual: Show example]

[Final frame]
That's it! Try this today and see the difference.

Drop a 🔥 if this helped you!
Follow for more tips!`,

    funny: `[Open with surprised expression]
"Did you just search for ${topic}?"

[Cut to comedic setup]
Let me tell you what happened when I tried ${topic}...

[Visual: Comedic reenactment]
First, I thought it would be easy. WRONG!

[Quick cuts showing failures]
Then I discovered the TRUTH...

[Punchline reveal]
And that's why you should never ${topic} on a Tuesday!

[End screen]
Tag someone who needs to see this! 😂`,

    motivational: `[Open with powerful text]
"TODAY is your day!"

[Intense music kicks in]
Listen up. ${topic} isn't just a dream...

[Visual: Inspiring imagery]
It's your REALITY waiting to happen.

Every champion started where you are RIGHT NOW.

[Build intensity]
Stop waiting. Stop doubting. Stop making excuses.

[Climax]
Your moment is NOW!

[Call to action]
Double tap if you're ready to change your life! 💪
Follow for daily motivation!`,

    trending: `[Trending sound/music starts]
[Text overlay] "${topic} be like..."

[Quick transition]
Everyone: Normal way
Me: *does ${topic} differently*

[Show contrast]
Expectation vs Reality of ${topic}

[Viral format]
POV: You just discovered ${topic}

[End with hook]
Part 2? 👀
Follow for the full story!`,

    story: `[Cinematic opening]
"Let me tell you about the time ${topic}..."

[Set the scene]
It was a normal day, until...

[Rising action]
Things started to get interesting when...

[Climax]
And then, the unexpected happened...

[Resolution]
What I learned from ${topic} changed everything.

[Conclusion]
The lesson? Always remember...

Want the full story? Follow for Part 2! 📖`,

    tutorial: `[Text overlay]
"How to ${topic} in 60 seconds"

[Step 1]
First, you need to...
[Visual: Show step clearly]

[Step 2]
Next, do this...
[Visual: Demonstrate]

[Step 3]
Then, simply...
[Visual: Show result]

[Pro tip]
Here's the secret nobody tells you...

[Final result]
And BOOM! You're done!

Save this for later! ⭐
Follow for more tutorials!`,
  }

  return scripts[style] || scripts.educational
}

function generateHashtags(topic: string, style: string): string {
  const commonTags = '#Shorts #YouTubeShorts #Viral'
  const styleTags: Record<string, string> = {
    educational: '#LearnOnTikTok #Educational #DidYouKnow #Facts',
    funny: '#Comedy #Funny #Humor #Memes',
    motivational: '#Motivation #Inspiration #Success #Mindset',
    trending: '#Trending #Viral #FYP #ForYou',
    story: '#Storytime #True #Real #Viral',
    tutorial: '#Tutorial #HowTo #DIY #Tips',
  }

  const topicTags = topic
    .split(' ')
    .slice(0, 3)
    .map(word => `#${word.replace(/[^a-zA-Z0-9]/g, '')}`)
    .join(' ')

  return `${commonTags} ${styleTags[style] || ''} ${topicTags}`.trim()
}

function generateTitle(topic: string, style: string): string {
  const templates: Record<string, string[]> = {
    educational: [
      `The Truth About ${topic}`,
      `What Nobody Tells You About ${topic}`,
      `${topic} Explained in 60 Seconds`,
    ],
    funny: [
      `${topic} Gone Wrong 😂`,
      `When ${topic} Doesn't Go As Planned`,
      `The Reality of ${topic}`,
    ],
    motivational: [
      `${topic} Will Change Your Life`,
      `This is Your Sign to ${topic}`,
      `Why ${topic} Matters NOW`,
    ],
    trending: [
      `${topic} Trend Explained`,
      `POV: ${topic}`,
      `Everyone Doing ${topic} Wrong`,
    ],
    story: [
      `The Time I ${topic}`,
      `You Won't Believe What Happened With ${topic}`,
      `My ${topic} Story`,
    ],
    tutorial: [
      `How to ${topic} (Easy Method)`,
      `${topic} Tutorial for Beginners`,
      `Master ${topic} in 60 Seconds`,
    ],
  }

  const options = templates[style] || templates.educational
  return options[Math.floor(Math.random() * options.length)]
}
