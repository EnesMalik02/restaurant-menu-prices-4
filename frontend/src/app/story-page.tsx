import { AppShell } from "@/components/layout/app-shell";
import { PageHeader } from "@/components/site/page-header";
import { Link } from "@/components/navigation/link";
import { story } from "./content";

export function StoryPage() {
  return (
    <AppShell>
      <PageHeader title="Our story">
        <p>{story.title}</p>
      </PageHeader>
      <section className="mx-auto grid max-w-6xl gap-12 px-5 py-16 sm:px-8 md:grid-cols-[1.1fr_1fr] md:gap-20 md:py-24">
        <div>
          <p className="font-display text-3xl font-light leading-snug tracking-tight sm:text-4xl">{story.lead}</p>
          <div className="mt-8 space-y-5 text-lg leading-relaxed text-[#4a3a30]">
            {story.paragraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        </div>
        <figure className="md:pt-10">
          <img
            src={story.photo}
            alt={story.photoAlt}
            loading="lazy"
            className="aspect-[4/5] w-full rounded-t-[10rem] rounded-b-md object-cover"
          />
          <figcaption className="mt-2 text-xs text-[#66554a]">Example photo</figcaption>
        </figure>
      </section>
      <section className="bg-[var(--olive)] text-[#f6efe3]">
        <div className="mx-auto grid max-w-6xl gap-10 px-5 py-14 sm:px-8 md:grid-cols-3">
          {story.principles.map((item) => (
            <div key={item.title}>
              <h2 className="font-display text-3xl font-light">{item.title}</h2>
              <p className="mt-2 leading-relaxed text-[#ece4cf]">{item.text}</p>
            </div>
          ))}
        </div>
      </section>
      <section className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-6 px-5 py-14 sm:px-8">
        <p className="font-display text-3xl font-light tracking-tight">Come and taste it.</p>
        <Link
          to="/menu"
          className="inline-flex min-h-12 items-center rounded-full bg-[#a3401d] px-7 font-medium text-[#fff8ee] transition hover:bg-[#8a3515] active:scale-[0.97]"
        >
          See the menu
        </Link>
      </section>
    </AppShell>
  );
}
