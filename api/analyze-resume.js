export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).json({ error: 'Method not allowed' });
  try {
    const body = typeof req.body === 'string' ? JSON.parse(req.body || '{}') : (req.body || {});
    const resumeText = body.resumeText || '';
    if (resumeText.trim().length < 50) {
      return res.status(400).json({ error: 'Please provide a valid resume with at least 50 characters' });
    }
    const wordCount = resumeText.split(/\s+/).length;
    const hasEmail = /\b[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Z|a-z]{2,}\b/.test(resumeText);
    const hasPhone = /\b\d{3}[-.]?\d{3}[-.]?\d{4}\b/.test(resumeText);
    const hasSkills = /skills|technologies|expertise/i.test(resumeText);
    const hasExperience = /experience|work|employment|position/i.test(resumeText);
    const hasEducation = /education|degree|university|college/i.test(resumeText);

    let atsScore = 50;
    if (hasEmail) atsScore += 10;
    if (hasPhone) atsScore += 5;
    if (hasSkills) atsScore += 15;
    if (hasExperience) atsScore += 10;
    if (hasEducation) atsScore += 10;
    if (wordCount > 200) atsScore += 5;
    if (wordCount > 400) atsScore += 5;

    const strengths = [];
    const improvements = [];
    if (hasEmail && hasPhone) strengths.push('Contact information is clearly provided');
    else improvements.push('Add complete contact information (email and phone)');
    if (hasSkills) strengths.push('Skills section is present');
    else improvements.push('Add a dedicated skills section with relevant technologies');
    if (hasExperience) strengths.push('Work experience is documented');
    else improvements.push('Include work experience or relevant projects');
    if (hasEducation) strengths.push('Educational background is mentioned');
    else improvements.push('Add your educational qualifications');

    return res.status(200).json({
      atsScore: Math.min(atsScore, 100),
      strengths: strengths.length ? strengths : ['Resume has basic structure'],
      improvements: improvements.length ? improvements : ['Keep refining and updating regularly'],
    });
  } catch {
    return res.status(500).json({ error: 'Failed to analyze resume' });
  }
}
