export const TEMPLATE_CATEGORIES = {
  professional: 'Professional',
  modern: 'Modern',
  creative: 'Creative',
  academic: 'Academic',
  technical: 'Technical',
};

export const TEMPLATES = [
  // Professional
  { id: 'classic', name: 'Classic', category: 'professional', color: '#1a365d', description: 'Traditional serif layout' },
  { id: 'professional', name: 'Professional', category: 'professional', color: '#1e3a5f', description: 'Corporate structured layout' },
  { id: 'executive', name: 'Executive', category: 'professional', color: '#2d2d2d', description: 'Senior leadership style' },
  { id: 'corporate', name: 'Corporate', category: 'professional', color: '#1e40af', description: 'Bold corporate header' },
  
  // Modern
  { id: 'modern', name: 'Modern', category: 'modern', color: '#6965db', description: 'Two-column with accent header' },
  { id: 'minimal', name: 'Minimal', category: 'modern', color: '#171717', description: 'Clean centered design' },
  { id: 'elegant', name: 'Elegant', category: 'modern', color: '#7c3aed', description: 'Sophisticated with serif accents' },
  { id: 'compact', name: 'Compact', category: 'modern', color: '#0891b2', description: 'Space-efficient layout' },
  
  // Creative
  { id: 'creative', name: 'Creative', category: 'creative', color: '#0d9488', description: 'Bold colors and typography' },
  { id: 'bold', name: 'Bold', category: 'creative', color: '#dc2626', description: 'Strong visual impact' },
  { id: 'stylish', name: 'Stylish', category: 'creative', color: '#db2777', description: 'Modern stylish design' },
  
  // Technical
  { id: 'tech', name: 'Tech', category: 'technical', color: '#1a1a2e', description: 'Developer-focused monospace' },
  { id: 'developer', name: 'Developer', category: 'technical', color: '#059669', description: 'Code-inspired layout' },
  
  // Academic
  { id: 'academic', name: 'Academic', category: 'academic', color: '#7c2d12', description: 'Research & education focused' },
];

export const TEMPLATE_PRESET_COLORS = {
  classic: '#1a365d',
  professional: '#1e3a5f',
  executive: '#2d2d2d',
  corporate: '#1e40af',
  modern: '#6965db',
  minimal: '#171717',
  elegant: '#7c3aed',
  compact: '#0891b2',
  creative: '#0d9488',
  bold: '#dc2626',
  stylish: '#db2777',
  tech: '#1a1a2e',
  developer: '#059669',
  academic: '#7c2d12',
};

// 🎨 Fonts Configuration
export const FONTS = [
  // Sans-Serif (Modern)
  { id: 'inter', name: 'Inter', category: 'Sans-Serif', stack: 'Inter, sans-serif' },
  { id: 'roboto', name: 'Roboto', category: 'Sans-Serif', stack: 'Roboto, sans-serif' },
  { id: 'poppins', name: 'Poppins', category: 'Sans-Serif', stack: 'Poppins, sans-serif' },
  { id: 'montserrat', name: 'Montserrat', category: 'Sans-Serif', stack: 'Montserrat, sans-serif' },
  { id: 'opensans', name: 'Open Sans', category: 'Sans-Serif', stack: '"Open Sans", sans-serif' },
  { id: 'lato', name: 'Lato', category: 'Sans-Serif', stack: 'Lato, sans-serif' },
  { id: 'raleway', name: 'Raleway', category: 'Sans-Serif', stack: 'Raleway, sans-serif' },
  { id: 'nunito', name: 'Nunito', category: 'Sans-Serif', stack: 'Nunito, sans-serif' },
  { id: 'worksans', name: 'Work Sans', category: 'Sans-Serif', stack: '"Work Sans", sans-serif' },
  { id: 'dmsans', name: 'DM Sans', category: 'Sans-Serif', stack: '"DM Sans", sans-serif' },
  
  // Serif (Classic)
  { id: 'georgia', name: 'Georgia', category: 'Serif', stack: 'Georgia, serif' },
  { id: 'playfair', name: 'Playfair Display', category: 'Serif', stack: '"Playfair Display", serif' },
  { id: 'merriweather', name: 'Merriweather', category: 'Serif', stack: 'Merriweather, serif' },
  { id: 'lora', name: 'Lora', category: 'Serif', stack: 'Lora, serif' },
  { id: 'crimson', name: 'Crimson Pro', category: 'Serif', stack: '"Crimson Pro", serif' },
  
  // Display
  { id: 'oswald', name: 'Oswald', category: 'Display', stack: 'Oswald, sans-serif' },
  
  // Monospace (Tech)
  { id: 'mono', name: 'JetBrains Mono', category: 'Monospace', stack: '"JetBrains Mono", monospace' },
  { id: 'firacode', name: 'Fira Code', category: 'Monospace', stack: '"Fira Code", monospace' },
];