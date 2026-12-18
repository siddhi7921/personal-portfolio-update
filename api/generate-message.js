export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).json({ error: 'Method not allowed' });
  try {
    const body = typeof req.body === 'string' ? JSON.parse(req.body || '{}') : (req.body || {});
    const { emotion = 'happy', context = 'this milestone' } = body;
    const templates = {
      happy: [`🎉 ${context}! Wishing you endless joy and wonderful moments ahead!`],
      sad: [`I'm here for you during ${context}. Remember, brighter days are ahead. 💙`],
      excited: [`OMG! ${context}! This is AMAZING! Can't wait to see what happens next! 🚀`],
      professional: [`Regarding ${context}, I wanted to reach out and discuss potential opportunities for collaboration.`],
      romantic: [`${context} reminds me of all the reasons I cherish you. ❤️`],
    };
    const pool = templates[emotion] || templates.happy;
    return res.status(200).json({ message: pool[0] });
  } catch {
    return res.status(500).json({ error: 'Failed to generate message' });
  }
}
