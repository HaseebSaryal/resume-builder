export function buildGeneratePrompt(formData) {
  return `You are an expert resume writer and ATS optimization specialist. Generate a professional, ATS-friendly resume based on the following user data.

Return ONLY valid JSON (no markdown, no code fences) with this exact structure:
{
  "summary": "professional summary string (200-400 chars)",
  "experiences": [
    {
      "id": "keep existing id if provided",
      "company": "string",
      "title": "string",
      "employmentType": "string",
      "startMonth": "string",
      "startYear": "string",
      "endMonth": "string",
      "endYear": "string",
      "current": boolean,
      "location": "string",
      "bullets": ["achievement bullet 1", "bullet 2", "bullet 3"]
    }
  ],
  "education": [
    {
      "id": "keep existing id",
      "institution": "string",
      "degreeType": "string",
      "field": "string",
      "startYear": "string",
      "endYear": "string",
      "grade": "string",
      "courses": "string",
      "achievements": "string"
    }
  ],
  "skills": {
    "technical": [{"name": "skill", "level": "Expert|Intermediate|Beginner"}],
    "soft": ["skill names"],
    "tools": ["tool names"]
  },
  "projects": [
    {
      "id": "keep existing id",
      "name": "string",
      "type": "string",
      "technologies": ["tech"],
      "liveUrl": "string",
      "githubUrl": "string",
      "description": "polished description",
      "startDate": "string",
      "endDate": "string"
    }
  ],
  "certifications": [
    {"id": "id", "name": "string", "issuer": "string", "year": "string"}
  ]
}

Rules:
- Use strong action verbs and quantify achievements where possible
- Each experience should have 3-5 bullet points
- Optimize for ATS with relevant keywords for target role: ${formData.targetRole || 'general'}
- Experience level: ${formData.experienceLevel || 'mid'}
- Industry: ${formData.industry || 'tech'}
- If summary field is empty in input, write one. If provided, improve it.
- Keep bullets under 120 characters each
- Preserve all IDs from input data

User data:
${JSON.stringify(formData, null, 2)}`;
}

export function buildBulletImprovePrompt(bullet, title, company) {
  return `Improve this resume bullet point. Make it stronger with action verbs and quantify achievements where possible. Keep it under 120 characters. Return ONLY the improved bullet text, nothing else.
Job Title: ${title}
Company: ${company}
Original bullet: ${bullet}`;
}

export function buildSummaryPrompt(resumeData) {
  return `Write a professional resume summary (200-400 characters) based on this resume data. Return ONLY the summary text, nothing else.

Target Role: ${resumeData.targetRole || 'Professional'}
Experience Level: ${resumeData.experienceLevel || 'mid'}

Resume Data:
${JSON.stringify(resumeData, null, 2)}`;
}

export function buildSkillsSuggestPrompt(jobTitle, industry = 'tech') {
  return `Suggest relevant skills for a "${jobTitle}" role in the ${industry} industry.
Return ONLY valid JSON (no markdown):
{
  "technical": ["skill1", "skill2", ...],
  "soft": ["soft skill 1", ...],
  "tools": ["tool1", "tool2", ...]
}
Include 10-12 technical skills, 5-6 soft skills, and 6-8 tools. Use industry-standard terms ATS systems recognize.`;
}

export function buildBulletsGeneratePrompt(experience, targetRole = '', count = 4) {
  return `Generate ${count} professional resume bullet points for this work experience.
Use strong action verbs and quantify achievements where possible. Each bullet under 120 characters.
Return ONLY valid JSON: {"bullets": ["bullet1", "bullet2", ...]}

Target Role: ${targetRole || 'General'}
Job Title: ${experience.title || ''}
Company: ${experience.company || ''}
Description/Notes: ${experience.description || 'No notes provided'}
Employment Type: ${experience.employmentType || ''}`;
}

export function buildAchievementRewritePrompt(text, context = '') {
  return `Rewrite this resume content to be stronger, more professional, and ATS-friendly.
Use confident tone, action verbs, and quantify results where possible.
Return ONLY the improved text, nothing else.

Context: ${context}
Original: ${text}`;
}

export function buildATSSuggestionsPrompt(resumeData, analysisResult, jobDescription = '') {
  return `You are an ATS resume expert. Based on this resume analysis, provide 5 specific, actionable improvements.
Return ONLY valid JSON: {"suggestions": ["suggestion1", "suggestion2", ...]}

Current ATS Score: ${analysisResult.score}/100
Issues: ${analysisResult.issues.join('; ') || 'None'}
Existing Suggestions: ${analysisResult.suggestions.join('; ')}
Job Description: ${jobDescription ? jobDescription.slice(0, 1500) : 'Not provided'}

Resume Summary: ${resumeData.summary || 'Missing'}
Target Role: ${resumeData.targetRole || 'Not specified'}
Experience Count: ${resumeData.experiences?.length || 0}
Skills: ${JSON.stringify(resumeData.skills || {})}`;
}

export function buildJobMatchPrompt(resumeData, jobDescription) {
  return `You are a resume optimization expert. Analyze how well this resume matches the job description.

Return ONLY valid JSON (no markdown):
{
  "matchPercentage": 0-100,
  "matchedKeywords": ["keyword1", ...],
  "missingKeywords": ["keyword1", ...],
  "missingSkills": ["skill1", ...],
  "strengths": ["strength1", ...],
  "gaps": ["gap1", ...],
  "tailoringSuggestions": ["suggestion1", ...],
  "recommendedSummary": "optional improved summary incorporating JD keywords (200-400 chars)"
}

Rules:
- Extract important ATS keywords from the job description
- Compare against resume content honestly
- missingKeywords should be important terms from JD not found in resume
- tailoringSuggestions must be specific and actionable

Job Description:
${jobDescription}

Resume Data:
${JSON.stringify(resumeData, null, 2)}`;
}

export function buildTailorResumePrompt(resumeData, jobDescription, missingKeywords) {
  return `Tailor this resume for the job description. Incorporate missing keywords naturally without lying.
Return ONLY valid JSON:
{
  "summary": "improved summary (200-400 chars)",
  "skillsToAdd": {"technical": ["skill"], "tools": ["tool"]},
  "experienceUpdates": [{"id": "existing id", "bullets": ["improved bullet"]}]
}

Missing keywords to incorporate: ${missingKeywords.join(', ')}

Job Description:
${jobDescription.slice(0, 2000)}

Resume:
${JSON.stringify(resumeData, null, 2)}`;
}

export function buildCoverLetterPrompt(resumeData, options = {}) {
  const { companyName = '', hiringManager = '', jobDescription = '', tone = 'professional', template = 'modern' } = options;
  return `Write a compelling cover letter based on this resume and job context.
Return ONLY valid JSON:
{
  "greeting": "Dear [Name],",
  "opening": "opening paragraph",
  "body": "middle paragraph(s) as single string with \\n\\n between paragraphs",
  "closing": "closing paragraph",
  "signOff": "Sincerely,"
}

Rules:
- Tone: ${tone}
- Style: ${template} (${template === 'formal' ? 'traditional business letter' : template === 'creative' ? 'engaging and personable' : 'clean professional'})
- Company: ${companyName || 'the company'}
- Hiring Manager: ${hiringManager || 'Hiring Manager'}
- Target Role: ${resumeData.targetRole || resumeData.personalInfo?.title || 'the position'}
- Reference specific achievements from the resume
- Keep total length 250-400 words
- Do not invent credentials not in the resume

Job Description:
${jobDescription ? jobDescription.slice(0, 1500) : 'Not provided'}

Resume:
${JSON.stringify(resumeData, null, 2)}`;
}


export function buildSmartPrompt(userInput) {
  return `You are an expert resume builder AI. Based on the user's natural language description below, generate a COMPLETE professional resume in JSON format.

USER DESCRIPTION:
"${userInput}"

INSTRUCTIONS:
1. Extract ALL available info from user's description (name, role, experience, education, skills, projects, etc.)
2. For MISSING information, intelligently generate realistic, professional content that fits the role
3. Make everything ATS-friendly with strong action verbs
4. Generate 3-5 quantified bullet points per experience
5. Include 8-12 relevant technical skills based on the role
6. Write a powerful 200-400 character professional summary
7. If user is a fresher/student, create projects instead of fake experience

Return ONLY valid JSON (no markdown, no code fences) with this EXACT structure:

{
  "personalInfo": {
    "fullName": "",
    "title": "",
    "email": "",
    "phone": "",
    "location": "",
    "linkedin": "",
    "github": "",
    "portfolio": ""
  },
  "summary": "professional summary (200-400 chars)",
  "targetRole": "extracted job title",
  "experienceLevel": "entry|mid|senior",
  "industry": "tech|finance|marketing|etc",
  "experiences": [
    {
      "company": "string",
      "title": "string",
      "employmentType": "Full-time",
      "startMonth": "Jan",
      "startYear": "2022",
      "endMonth": "Dec",
      "endYear": "2024",
      "current": false,
      "location": "string",
      "bullets": [
        "Achievement-focused bullet with metrics under 120 chars",
        "Another strong bullet",
        "Third impactful point"
      ]
    }
  ],
  "education": [
    {
      "institution": "string",
      "degreeType": "BS|MS|BBA|etc",
      "field": "string",
      "startYear": "2018",
      "endYear": "2022",
      "grade": "3.5/4.0",
      "courses": "",
      "achievements": ""
    }
  ],
  "skills": {
    "technical": [
      {"name": "React", "level": "Expert"},
      {"name": "JavaScript", "level": "Expert"}
    ],
    "soft": ["Communication", "Teamwork"],
    "tools": ["Git", "VS Code"]
  },
  "projects": [
    {
      "name": "string",
      "type": "Personal|Professional|Academic",
      "technologies": ["React", "Node.js"],
      "liveUrl": "",
      "githubUrl": "",
      "description": "polished description under 200 chars",
      "startDate": "Jan 2024",
      "endDate": "Mar 2024"
    }
  ],
  "certifications": []
}

CRITICAL RULES:
- If user didn't mention email/phone/links, leave them as empty strings ""
- NEVER invent specific company names or fake credentials user didn't mention
- For missing experience, leave experiences array empty [] (don't fake jobs)
- Generate 2-3 realistic projects if user mentions being a student/fresher
- Use industry-standard terminology
- Keep bullets under 120 characters each
- Be specific, professional, and ATS-optimized`;
};
