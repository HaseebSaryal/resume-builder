export async function exportToPDF(elementId, filename) {
  if (typeof window === 'undefined') return;

  const html2pdf = (await import('html2pdf.js')).default;
  const element = document.getElementById(elementId);

  if (!element) {
    throw new Error('Resume preview element not found');
  }

  const clone = element.cloneNode(true);
  clone.style.transform = 'none';
  clone.style.transformOrigin = 'top center';
  clone.style.width = '210mm';
  clone.style.minHeight = '297mm';

  const wrapper = document.createElement('div');
  wrapper.style.position = 'absolute';
  wrapper.style.left = '-9999px';
  wrapper.style.top = '0';
  wrapper.style.width = '210mm';
  wrapper.style.background = '#ffffff';
  wrapper.appendChild(clone);
  document.body.appendChild(wrapper);

  // 🔥 FIX: Convert all lab/oklch colors to RGB
  const convertColors = (el) => {
    const computed = window.getComputedStyle(el);
    const props = ['color', 'backgroundColor', 'borderColor', 'borderTopColor', 'borderRightColor', 'borderBottomColor', 'borderLeftColor', 'outlineColor', 'fill', 'stroke'];
    
    props.forEach((prop) => {
      const value = computed[prop];
      if (value && (value.includes('lab(') || value.includes('oklch(') || value.includes('oklab(') || value.includes('lch('))) {
        // Force fallback to rgb
        const temp = document.createElement('div');
        temp.style.color = value;
        document.body.appendChild(temp);
        const rgb = window.getComputedStyle(temp).color;
        document.body.removeChild(temp);
        el.style[prop] = rgb.includes('lab') || rgb.includes('oklch') ? '#000000' : rgb;
      }
    });
  };

  // Apply to clone and all children
  convertColors(clone);
  clone.querySelectorAll('*').forEach(convertColors);

  const opt = {
    margin: [8, 8, 8, 8],
    filename: filename || 'resume.pdf',
    image: { type: 'jpeg', quality: 0.98 },
    html2canvas: {
      scale: 2,
      useCORS: true,
      backgroundColor: '#ffffff',
      logging: false,
      letterRendering: true,
      allowTaint: true,
    },
    jsPDF: { unit: 'mm', format: 'a4', orientation: 'portrait', compress: true },
    pagebreak: { mode: ['avoid-all', 'css', 'legacy'] },
  };

  try {
    await html2pdf().set(opt).from(clone).save();
  } finally {
    document.body.removeChild(wrapper);
  }
}

export function printResume(elementId) {
  const element = document.getElementById(elementId);
  if (!element) throw new Error('Resume preview element not found');

  const printWindow = window.open('', '_blank');
  if (!printWindow) throw new Error('Pop-up blocked. Allow pop-ups to print.');

  printWindow.document.write(`
    <!DOCTYPE html>
    <html>
      <head>
        <title>Resume</title>
        <style>
          @page { size: A4; margin: 10mm; }
          body { margin: 0; padding: 0; background: white; }
          .resume-preview { transform: none !important; }
          .no-break { page-break-inside: avoid; }
        </style>
      </head>
      <body>${element.innerHTML}</body>
    </html>
  `);
  printWindow.document.close();
  printWindow.onload = () => {
    printWindow.print();
    printWindow.close();
  };
}

export function getResumeFilename(personalInfo) {
  const first = personalInfo?.fullName?.split(' ')?.[0] || 'Resume';
  const last = personalInfo?.fullName?.split(' ')?.slice(1)?.join('-') || '';
  return `${first}${last ? `-${last}` : ''}-Resume.pdf`;
}