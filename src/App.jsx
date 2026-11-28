import { useState } from 'react'

const profile = {
  name: 'Emmy',
  bio: 'Mechanical engineering student & freelancer — web development, technical writing, and simulation.',
}

const links = [
  { label: 'X', url: 'https://x.com/Emmy_sniper', host: 'x.com' },
  { label: 'GitHub', url: 'https://github.com/emmytonye73-beep', host: 'github.com' },
  { label: 'Email me', url: 'mailto:emmytonye73@gmail.com', host: 'emmytonye73@gmail.com' },
]

const initials = profile.name
  .split(' ')
  .map((w) => w[0])
  .join('')
  .slice(0, 2)
  .toUpperCase()

export default function App() {
  const [dark, setDark] = useState(() =>
    document.documentElement.classList.contains('dark'),
  )

  const toggleTheme = () => {
    const next = !dark
    setDark(next)
    document.documentElement.classList.toggle('dark', next)
    try {
      localStorage.setItem('theme', next ? 'dark' : 'light')
    } catch (e) {}
  }

  return (
    <main className="relative flex min-h-screen justify-center bg-neutral-50 px-4 py-12 text-neutral-900 sm:py-20 dark:bg-neutral-950 dark:text-neutral-100">
      <button
        onClick={toggleTheme}
        aria-label={dark ? 'Switch to light mode' : 'Switch to dark mode'}
        className="absolute right-4 top-4 flex h-10 w-10 items-center justify-center rounded-full border border-neutral-300 bg-white text-lg transition hover:bg-neutral-100 focus:outline-none focus-visible:ring-2 focus-visible:ring-neutral-500 dark:border-neutral-700 dark:bg-neutral-900 dark:hover:bg-neutral-800"
      >
        {dark ? '☀️' : '🌙'}
      </button>

      <div className="w-full max-w-md">
        <header className="mb-10 text-center">
          <div
            aria-hidden="true"
            className="mx-auto mb-5 flex h-20 w-20 items-center justify-center rounded-full border border-neutral-300 bg-white text-2xl font-semibold tracking-wide dark:border-neutral-700 dark:bg-neutral-900"
          >
            {initials}
          </div>
          <h1 className="text-2xl font-semibold tracking-tight">{profile.name}</h1>
          <p className="mt-2 text-sm leading-relaxed text-neutral-600 dark:text-neutral-400">
            {profile.bio}
          </p>
        </header>

        <nav aria-label="Links">
          <ul className="space-y-3">
            {links.map((link) => (
              <li key={link.label}>
                <a
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between rounded-xl border border-neutral-200 bg-white px-5 py-4 text-base font-medium transition hover:border-neutral-400 hover:bg-neutral-100 focus:outline-none focus-visible:ring-2 focus-visible:ring-neutral-500 active:scale-[0.99] dark:border-neutral-800 dark:bg-neutral-900 dark:hover:border-neutral-600 dark:hover:bg-neutral-800 dark:focus-visible:ring-neutral-300"
                >
                  <span>
                    <span className="block">{link.label}</span>
                    {link.host && (
                      <span className="block text-xs font-normal text-neutral-500 dark:text-neutral-400">
                        {link.host}
                      </span>
                    )}
                  </span>
                  <span aria-hidden="true" className="text-neutral-400 dark:text-neutral-500">
                    ↗
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </main>
  )
}