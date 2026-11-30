const SITES = [
  {
    name: "Out The Door Trip",
    href: "https://www.outthedoortrip.com",
    blurb: "every way there, true total cost",
  },
  {
    name: "Heard for Generations",
    href: "https://heardforgenerations.com",
    blurb: "life stories, kept for family",
  },
  {
    name: "Marpo",
    href: "https://marpo.social",
    blurb: "places worth going, people worth meeting",
  },
];

export default function SiteNetwork() {
  return (
    <footer className="flex-none border-t border-white/10 bg-[#05070d] px-4 py-2 text-center text-[12px] leading-relaxed text-slate-400">
      More from the same maker:{" "}
      {SITES.map((s, i) => (
        <span key={s.href}>
          {i > 0 && <span className="mx-1.5 text-slate-600">·</span>}
          <a
            href={s.href}
            target="_blank"
            rel="noreferrer"
            className="font-medium text-slate-200 underline-offset-2 hover:underline"
          >
            {s.name}
          </a>{" "}
          <span className="hidden sm:inline">— {s.blurb}</span>
        </span>
      ))}
    </footer>
  );
}
