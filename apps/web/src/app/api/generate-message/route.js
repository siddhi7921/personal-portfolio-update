export async function POST(request) {
  try {
    const { emotion, context } = await request.json();

    // Mock message generation - In production, use GPT-4 or similar
    const templates = {
      happy: [
        `🎉 ${context}! Wishing you endless joy and wonderful moments ahead!`,
        `So excited about ${context}! May happiness follow you everywhere! 🌟`,
        `${context} - what a beautiful reason to celebrate! Sending you all the positive vibes! ✨`,
      ],
      sad: [
        `I'm here for you during ${context}. Remember, brighter days are ahead. 💙`,
        `Thinking of you as you navigate ${context}. You're stronger than you know.`,
        `${context} is tough, but you're not alone. Sending comfort your way. 🤗`,
      ],
      excited: [
        `OMG! ${context}! This is AMAZING! Can't wait to see what happens next! 🚀`,
        `SO PUMPED about ${context}! This is going to be EPIC! 🔥`,
        `${context}?! This is the energy we need! Let's GO! ⚡`,
      ],
      professional: [
        `Regarding ${context}, I wanted to reach out and discuss potential opportunities for collaboration.`,
        `I hope this message finds you well. I'm writing about ${context} and would appreciate your insights.`,
        `Thank you for considering ${context}. I look forward to our continued partnership.`,
      ],
      romantic: [
        `${context} reminds me of all the reasons I cherish you. You mean the world to me. 💕`,
        `Thinking about ${context} and how lucky I am to have you in my life. ❤️`,
        `${context} - just another moment that makes me fall for you all over again. 🌹`,
      ],
    };

    const emotionTemplates = templates[emotion] || templates.happy;
    const message =
      emotionTemplates[Math.floor(Math.random() * emotionTemplates.length)];

    // Simulate AI processing
    await new Promise((resolve) => setTimeout(resolve, 1500));

    return Response.json({ message });
  } catch (error) {
    console.error("Message Generation Error:", error);
    return Response.json(
      { error: "Failed to generate message" },
      { status: 500 },
    );
  }
}
