import type { ReactNode } from "react";
import { site } from "@/app/site";
import { restaurant } from "@/app/content";
import { Link } from "@/components/navigation/link";
import { LegalLinks } from "@/features/legal";

export const NAV = [
  { to: "/menu", label: "Menu" },
  { to: "/story", label: "Our story" },
  { to: "/visit", label: "Hours & location" },
] as const;

export function LogoMark({ className = "size-9" }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" aria-hidden className={className}>
      <rect width="32" height="32" rx="8" fill="#d5622f" />
      <path
        d="M16 5c3 4 6 7 6 11a6 6 0 0 1-12 0c0-2 1-3 2-4 0 2 1 3 2 3 0-4-1-6 2-10z"
        fill="#1f1611"
      />
      <path d="M16 27c-3 0-5-2-5-4 3 0 5 2 5 4z" fill="#f6efe3" />
    </svg>
  );
}

export function AppShell({ children }: { children: ReactNode }) {
  return (
    <div className="flex min-h-dvh flex-col">
      <header className="bg-[var(--ink)] text-[#f6efe3]">
        <div className="mx-auto flex min-h-16 max-w-6xl flex-wrap items-center justify-between gap-x-6 px-5 py-2 sm:px-8">
          <Link
            to="/"
            className="font-display flex min-h-11 items-center gap-3 text-xl tracking-tight"
          >
            <LogoMark />
            {site.name}
          </Link>
          <nav aria-label="Main" className="flex items-center gap-1 text-sm sm:gap-3">
            {NAV.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                className="inline-flex min-h-11 items-center rounded-md px-2.5 text-[#e9dcc4] transition-colors hover:text-white sm:px-3"
              >
                {item.label}
              </Link>
            ))}
          </nav>
        </div>
      </header>
      <main className="flex-1">{children}</main>
      <footer className="bg-[var(--ink)] text-[#e9dcc4]">
        <div className="mx-auto grid max-w-6xl gap-10 px-5 py-14 sm:px-8 md:grid-cols-[1.4fr_1fr_1fr]">
          <div>
            <p className="font-display flex items-center gap-3 text-2xl text-white">
              <LogoMark className="size-8" />
              {site.name}
            </p>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-[#cdbd9f]">
              {restaurant.tagline} Come hungry, stay for the fire.
            </p>
          </div>
          <nav aria-label="Footer">
            <p className="text-sm font-medium text-white">Explore</p>
            <ul className="mt-3 space-y-1 text-sm">
              {NAV.map((item) => (
                <li key={item.to}>
                  <Link
                    to={item.to}
                    className="inline-flex min-h-11 min-w-11 items-center text-[#cdbd9f] hover:text-white"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <div className="space-y-2 text-sm text-[#cdbd9f]">
            <p className="font-medium text-white">Find us</p>
            {restaurant.phone && (
              <p>
                <a className="inline-flex min-h-11 items-center hover:text-white" href={`tel:${restaurant.phone}`}>
                  {restaurant.phone}
                </a>
              </p>
            )}
            {restaurant.address && <p>{restaurant.address}</p>}
            {restaurant.instagram && (
              <p>
                <a className="inline-flex min-h-11 items-center hover:text-white" href={restaurant.instagram}>
                  Instagram
                </a>
              </p>
            )}
            <Link to="/visit" className="inline-flex min-h-11 items-center underline underline-offset-4 hover:text-white">
              Hours & location
            </Link>
          </div>
        </div>
        <div className="border-t border-white/10">
          <div className="mx-auto flex max-w-6xl flex-col gap-3 px-5 py-5 text-xs text-[#b8a888] sm:px-8 md:flex-row md:items-center md:justify-between">
            <p>
              © {new Date().getFullYear()} {site.name}. Photos from{" "}
              <a className="underline underline-offset-2" href="https://pixabay.com">
                Pixabay
              </a>
              , example images.
            </p>
            <LegalLinks className="[&_a]:inline-flex [&_a]:min-h-11 [&_a]:items-center [&_a]:text-[#b8a888] [&_a:hover]:text-white" />
          </div>
        </div>
      </footer>
    </div>
  );
}
