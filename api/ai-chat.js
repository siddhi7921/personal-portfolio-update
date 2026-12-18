export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).json({ error: 'Method not allowed' });
  try {
    const body = typeof req.body === 'string' ? JSON.parse(req.body || '{}') : (req.body || {});
    const message = body.message || '';
    const responses = [
      "That's a great question! As an AI assistant, I'm here to help you explore AI and machine learning concepts.",
      "I'd be happy to help with that! AI is transforming how we build applications.",
      "Interesting! Let me share some insights about that topic.",
      "That's exactly the kind of innovative thinking that drives AI forward!",
    ];
    const pick = responses[Math.floor(Math.random() * responses.length)];
    return res.status(200).json({
      response: `${pick} You asked: "${message}". Explore the Projects and Resume sections for full implementation details.`,
    });
  } catch {
    return res.status(500).json({ error: 'Failed to process chat message' });
  }
}
