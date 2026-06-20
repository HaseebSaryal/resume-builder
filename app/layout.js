import { 
  Inter, 
  Roboto, 
  Poppins, 
  Montserrat,
  Open_Sans,
  Lato,
  Raleway,
  Nunito,
  Work_Sans,
  DM_Sans,
  Playfair_Display,
  Merriweather,
  Lora,
  Crimson_Pro,
  Oswald,
  JetBrains_Mono,
  Fira_Code,
} from 'next/font/google';
import './globals.css';
import { ThemeProvider } from '../components/Providers/ThemeProvider';
import { ToastProvider } from '../components/Providers/ToastProvider';

// Sans-Serif
const inter = Inter({ subsets: ['latin'], variable: '--font-inter' });
const roboto = Roboto({ weight: ['400','500','700'], subsets: ['latin'], variable: '--font-roboto' });
const poppins = Poppins({ weight: ['400','500','600','700'], subsets: ['latin'], variable: '--font-poppins' });
const montserrat = Montserrat({ subsets: ['latin'], variable: '--font-montserrat' });
const openSans = Open_Sans({ subsets: ['latin'], variable: '--font-opensans' });
const lato = Lato({ weight: ['400','700'], subsets: ['latin'], variable: '--font-lato' });
const raleway = Raleway({ subsets: ['latin'], variable: '--font-raleway' });
const nunito = Nunito({ subsets: ['latin'], variable: '--font-nunito' });
const workSans = Work_Sans({ subsets: ['latin'], variable: '--font-worksans' });
const dmSans = DM_Sans({ subsets: ['latin'], variable: '--font-dmsans' });

// Serif
const playfair = Playfair_Display({ subsets: ['latin'], variable: '--font-playfair' });
const merriweather = Merriweather({ weight: ['400','700'], subsets: ['latin'], variable: '--font-merriweather' });
const lora = Lora({ subsets: ['latin'], variable: '--font-lora' });
const crimson = Crimson_Pro({ subsets: ['latin'], variable: '--font-crimson' });

// Display
const oswald = Oswald({ subsets: ['latin'], variable: '--font-oswald' });

// Mono
const jetbrains = JetBrains_Mono({ subsets: ['latin'], variable: '--font-jetbrains' });
const firaCode = Fira_Code({ subsets: ['latin'], variable: '--font-firacode' });

const allFonts = [
  inter.variable, roboto.variable, poppins.variable, montserrat.variable,
  openSans.variable, lato.variable, raleway.variable, nunito.variable,
  workSans.variable, dmSans.variable, playfair.variable, merriweather.variable,
  lora.variable, crimson.variable, oswald.variable, jetbrains.variable, firaCode.variable,
].join(' ');

export const metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000'),
  title: 'AI Resume Builder — Free Professional Resume Maker',
  description: 'Build ATS-friendly resumes with AI. 14+ templates, 15+ fonts, drag & drop. Free!',
  keywords: ['resume builder', 'AI resume', 'ATS resume', 'CV builder'],
  openGraph: {
    title: 'AI Resume Builder — Free & Powered by AI',
    description: '14+ templates, 15+ fonts, AI content. Build perfect resume free.',
    images: ['/og-image.png'],
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${allFonts} font-sans antialiased min-h-screen`}>
        <ThemeProvider>
          <ToastProvider>{children}</ToastProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}