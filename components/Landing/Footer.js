import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="border-t border-zinc-200 dark:border-zinc-800 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-sm text-zinc-500">
            © {new Date().getFullYear()} AI Resume Builder. Free & open source.
          </p>
          <div className="flex gap-6 text-sm text-zinc-500">
            <Link href="/builder/ai" className="hover:text-[#6965db]">AI Mode</Link>
            <Link href="/builder/manual" className="hover:text-[#6965db]">Manual Mode</Link>
            <Link href="/builder" className="hover:text-[#6965db]">Builder</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
