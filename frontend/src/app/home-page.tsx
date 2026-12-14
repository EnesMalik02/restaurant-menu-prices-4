import { ArrowRight } from "lucide-react";
import { AppShell } from "@/components/layout/app-shell";
import { Link } from "@/components/navigation/link";
import { HoursList } from "@/components/site/hours-list";
import { featuredDishIds, formatPrice, menu, openingHours, restaurant, story } from "./content";

const featured = menu
  .flatMap((category) => category.dishes)
  .filter((dish) => featuredDishIds.includes(dish.id));

function todayLine(): string {
  const index = (new Date().getDay() + 6) % 7; // Monday first
  const today = openingHours[index];
  if (!today) return "";
  return "closed" in today
    ? `Today we're closed`
    : `Open today ${today.open} – ${today.close}`;
}

export function HomePage() {
  const today = todayLine();
  return (
    <AppShell>
      <section className="relative isolate overflow-hidden bg-[var(--ink)] text-[#f6efe3]">
        <img
          src="/images/dining-hero.jpg"
          alt="A laid table with glasses and a shared dish in warm light"
          className="absolute inset-0 -z-20 size-full object-cover object-center"
        />
        <div
          aria-hidden
          className="absolute inset-0 -z-10 bg-gradient-to-r from-[#1f1611] via-[#1f1611]/85 to-[#1f1611]/30 md:via-[#1f1611]/70"
        />
        <div
          aria-hidden
          className="absolute -bottom-40 -left-24 -z-10 size-[28rem] rounded-full bg-[#d5622f]/30 blur-3xl"
        />
        <div className="mx-auto flex min-h-[calc(100dvh-4rem)] max-w-6xl flex-col justify-end px-5 pb-10 pt-24 sm:px-8 sm:pb-14 md:min-h-[44rem]">
          <p className="rise text-sm tracking-wide text-[#e8b08a]" style={{ animationDelay: "0.05s" }}>
            Wood-fire kitchen
          </p>
          <h1
            className="font-display rise mt-4 max-w-4xl text-[clamp(3.25rem,10vw,8.5rem)] font-light leading-[0.92] tracking-tight"
            style={{ animationDelay: "0.15s" }}
          >
            Everything
            <br />
            tastes better
            <br />
            <em className="font-normal text-[#ee8a55]">over fire.</em>
          </h1>
          <p
            className="rise mt-7 max-w-md text-lg leading-relaxed text-[#e9dcc4]"
            style={{ animationDelay: "0.3s" }}
          >
            {restaurant.intro}
          </p>
          <div className="rise mt-9 flex flex-wrap items-center gap-4" style={{ animationDelay: "0.45s" }}>
            <Link
              to="/menu"
              className="group inline-flex min-h-12 items-center gap-2 rounded-full bg-[#d5622f] px-7 font-medium text-[#1f1611] transition hover:bg-[#ee8a55] active:scale-[0.97]"
            >
              See the menu
              <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" aria-hidden />
            </Link>
            <Link
              to="/visit"
              className="inline-flex min-h-12 items-center rounded-full border border-[#f6efe3]/40 px-7 font-medium transition hover:bg-white/10 active:scale-[0.97]"
            >
              Hours & location
            </Link>
          </div>
          {today && (
            <p className="mt-10 flex items-center gap-3 border-t border-white/15 pt-5 text-sm text-[#e9dcc4]">
              <span aria-hidden className="size-2 rounded-full bg-[#ee8a55] shadow-[0_0_12px_3px_#d5622f]" />
              {today}
            </p>
          )}
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-20 sm:px-8 md:py-28">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <h2 className="font-display max-w-xl text-4xl font-light leading-tight tracking-tight sm:text-6xl">
            From the fire, tonight.
          </h2>
          <Link to="/menu" className="inline-flex min-h-11 items-center gap-2 font-medium text-[#8a3515] underline underline-offset-4">
            The full menu
            <ArrowRight className="size-4" aria-hidden />
          </Link>
        </div>
        <ul className="mt-12 grid gap-px overflow-hidden rounded-md border border-[#d9c9ad] bg-[#d9c9ad] md:grid-cols-3">
          {featured.map((dish) => (
            <li key={dish.id} className="bg-[var(--card)] p-7 transition-colors hover:bg-[#f1e7d4] sm:p-9">
              <p className="font-display text-4xl font-light tabular-nums text-[#a3401d]">{formatPrice(dish.price)}</p>
              <h3 className="font-display mt-6 text-2xl">{dish.name}</h3>
              <p className="mt-2 leading-relaxed text-[#66554a]">{dish.description}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className="bg-[var(--olive)] text-[#f6efe3]">
        <div className="mx-auto grid max-w-6xl gap-10 px-5 py-20 sm:px-8 md:grid-cols-[1.3fr_1fr] md:items-end md:py-28">
          <p className="font-display text-[clamp(2rem,5vw,4rem)] font-light leading-[1.1] tracking-tight">
            {story.lead}
          </p>
          <div>
            <p className="leading-relaxed text-[#ece4cf]">{story.paragraphs[0]}</p>
            <Link
              to="/story"
              className="mt-6 inline-flex min-h-12 items-center gap-2 rounded-full border border-[#f6efe3]/50 px-7 font-medium transition hover:bg-white/10 active:scale-[0.97]"
            >
              Our story
              <ArrowRight className="size-4" aria-hidden />
            </Link>
          </div>
        </div>
      </section>

      <section className="mx-auto grid max-w-6xl gap-12 px-5 py-20 sm:px-8 md:grid-cols-[1fr_1.2fr] md:gap-20 md:py-28">
        <div>
          <h2 className="font-display text-4xl font-light leading-tight tracking-tight sm:text-6xl">
            Pull up a chair.
          </h2>
          <p className="mt-5 max-w-sm text-lg leading-relaxed text-[#4a3a30]">
            {restaurant.address || "Come and find us. The fire is lit while we are open."}
          </p>
          <Link
            to="/visit"
            className="mt-8 inline-flex min-h-12 items-center gap-2 rounded-full bg-[#a3401d] px-7 font-medium text-[#fff8ee] transition hover:bg-[#8a3515] active:scale-[0.97]"
          >
            Hours & location
            <ArrowRight className="size-4" aria-hidden />
          </Link>
        </div>
        <HoursList />
      </section>
    </AppShell>
  );
}
