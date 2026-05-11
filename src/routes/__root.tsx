import { HeadContent, Scripts, createRootRoute, Link } from '@tanstack/react-router'

import '../styles.css'

export const Route = createRootRoute({
  head: () => ({
    meta: [
      {
        charSet: 'utf-8',
      },
      {
        name: 'viewport',
        content: 'width=device-width, initial-scale=1',
      },
      {
        title: 'Molatelo Pholoane | Electrical Engineering Portfolio',
      },
    ],
  }),
  shellComponent: RootDocument,
})

function RootDocument({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="dark">
      <head>
        <HeadContent />
      </head>
      <body className="bg-[#0a0f1c] text-white">
        <nav className="fixed w-full top-0 bg-[#111827] px-[8%] py-[18px] flex justify-between items-center z-50 border-b border-[#1f2937]">
          <span className="text-sky-400 font-bold text-lg">Molatelo Pholoane</span>
          <ul className="flex gap-5 list-none">
            <li><Link to="/" className="text-white hover:text-sky-400 transition-colors text-sm no-underline">About</Link></li>
            <li><Link to="/resume" className="text-white hover:text-sky-400 transition-colors text-sm no-underline">Resume</Link></li>
            <li><Link to="/projects" className="text-white hover:text-sky-400 transition-colors text-sm no-underline">Projects</Link></li>
            <li><Link to="/contact" className="text-white hover:text-sky-400 transition-colors text-sm no-underline">Contact</Link></li>
          </ul>
        </nav>
        {children}
        <Scripts />
      </body>
    </html>
  )
}
