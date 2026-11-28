// Edit this block to make the page yours.
const profile = {
  name: "EmmY",
  bio: "Product designer in Port Harcourt. I build small tools and write about how things work.",
  initials: "AO",
};

const links = [
  { label: "Portfolio", url: "NOPR", host: "EMMY" },
  { label: "Writing", url: "https://example.com/blog", host: "example.com/blog" },
  { label: "GitHub", url: "https://github.com", host: "github.com" },
  { label: "Email me", url: "mailto:hello@example.com", host: "hello@example.com" },
];

export default function App() {
  return (
    <main className="min-h-dvh flex justify-center px-5 py-14 sm:py-20">
      <div className="w-full max-w-md">
        <header className="flex flex-col items-center text-center">
          <div
            aria-hidden="true"
            className="size-20 rounded-full bg-panel border border-line grid place-items-center font-display text-2xl font-semibold text-accent"
          >
            {profile.initials}
          </div>
          <h1 className="mt-5 font-display text-3xl font-bold tracking-tight">
            {profile.name}
          </h1>
          <p className="mt-2 max-w-sm text-muted leading-relaxed">{profile.bio}</p>
        </header>

        <nav aria-label="Links" className="mt-10">
          <ul className="flex flex-col gap-3">
            {links.map((link) => (
              <li key={link.label}>
                <a
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center justify-between gap-4 rounded-xl border border-line bg-panel px-5 py-4 transition-colors hover:border-accent focus-visible:border-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
                >
                  <span className="font-medium">{link.label}</span>
                  <span className="truncate text-sm text-muted group-hover:text-accent">
                    {link.host}
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </main>
  );
}
