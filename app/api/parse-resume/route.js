import { NextResponse } from 'next/server';
import { callGroq, parseJsonResponse } from '../../../lib/groqClient';

async function extractTextFromPDF(buffer) {
  const { extractText, getDocumentProxy } = await import('unpdf');
  const pdf = await getDocumentProxy(new Uint8Array(buffer));
  const { text } = await extractText(pdf, { mergePages: true });
  return text;
}

async function extractTextFromDOCX(buffer) {
  const mammoth = await import('mammoth');
  const result = await mammoth.extractRawText({ buffer });
  return result.value;
}

async function extractFileText(file) {
  const buffer = Buffer.from(await file.arrayBuffer());
  
  if (file.name.toLowerCase().endsWith('.pdf')) {
    return await extractTextFromPDF(buffer);
  }
  
  if (file.name.toLowerCase().endsWith('.docx')) {
    return await extractTextFromDOCX(buffer);
  }
  
  throw new Error('Only PDF and DOCX files supported');
}

function buildParsePrompt(text) {
  return `Extract resume data from this text. Return ONLY valid JSON:

RESUME TEXT:
${text}

JSON STRUCTURE:
{
  "personalInfo": {
    "fullName": "", "title": "", "email": "", "phone": "",
    "location": "", "linkedin": "", "github": "", "portfolio": ""
  },
  "summary": "",
  "targetRole": "",
  "experiences": [
    {
      "company": "", "title": "", "employmentType": "Full-time",
      "startMonth": "", "startYear": "", "endMonth": "", "endYear": "",
      "current": false, "location": "", "bullets": []
    }
  ],
  "education": [
    {
      "institution": "", "degreeType": "", "field": "",
      "startYear": "", "endYear": "", "grade": ""
    }
  ],
  "skills": {
    "technical": [{"name": "", "level": "Expert"}],
    "soft": [], "tools": []
  },
  "projects": [
    {
      "name": "", "technologies": [], "description": "",
      "liveUrl": "", "githubUrl": ""
    }
  ],
  "certifications": []
}

Rules:
- Extract ONLY what's in the resume, don't invent
- Empty string "" if field not found
- Split paragraphs into bullets array
- Extract ALL skills mentioned`;
}

export async function POST(request) {
  try {
    const formData = await request.formData();
    const file = formData.get('file');
    
    if (!file) {
      return NextResponse.json({ error: 'No file provided' }, { status: 400 });
    }

    if (file.size > 5 * 1024 * 1024) {
      return NextResponse.json({ error: 'File too large (max 5MB)' }, { status: 400 });
    }

    console.log('📄 Extracting:', file.name);
    const text = await extractFileText(file);
    console.log('✅ Got', text.length, 'chars');
    
    if (!text || text.length < 50) {
      return NextResponse.json({ error: 'Empty file content' }, { status: 400 });
    }

    console.log('🤖 AI parsing...');
    const prompt = buildParsePrompt(text.slice(0, 10000));
    const aiResponse = await callGroq(prompt, { 
      temperature: 0.3,
      jsonMode: true,
      maxTokens: 8192,
    });
    
    const parsed = parseJsonResponse(aiResponse);

    const id = () => Math.random().toString(36).slice(2, 11);
    
    if (parsed.experiences) parsed.experiences = parsed.experiences.map(e => ({ ...e, id: id(), description: '' }));
    if (parsed.education) parsed.education = parsed.education.map(e => ({ ...e, id: id() }));
    if (parsed.projects) parsed.projects = parsed.projects.map(p => ({ ...p, id: id() }));
    if (parsed.certifications) parsed.certifications = parsed.certifications.map(c => ({ ...c, id: id() }));

    console.log('✅ Done');
    return NextResponse.json({ success: true, resume: parsed });

  } catch (error) {
    console.error('❌ Error:', error);
    return NextResponse.json({ 
      error: error.message || 'Failed to parse' 
    }, { status: 500 });
  }
}