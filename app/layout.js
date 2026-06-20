import { Inter } from 'next/font/google';
import './globals.css';
import { ThemeProvider } from '../components/Providers/ThemeProvider';
import { ToastProvider } from '../components/Providers/ToastProvider';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
});

export const metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000'),
  title: 'AI Resume Builder — Free Professional Resume Maker',
  description:
    'Build ATS-friendly resumes with AI or manually. 6 templates, drag & drop sections, PDF download. Free, no signup.',
  keywords: [
    'resume builder',
    'AI resume maker',
    'free CV builder',
    'ATS resume',
    'drag drop resume',
  ],
  openGraph: {
    title: 'AI Resume Builder — Free & Powered by Gemini AI',
    description:
      '6 templates, AI content, drag & drop. Build your perfect resume free.',
    images: ['/og-image.png'],
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${inter.variable} font-sans antialiased min-h-screen`}>
        <ThemeProvider>
          <ToastProvider>{children}</ToastProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
